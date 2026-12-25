import "server-only";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "./prisma";
import { MOTIVATION_MAX, NAME_MAX, cleanName, isDepartment, isYear, type Department, type Year } from "./member-options";

/** What the signed-in member can see about themselves. */
export interface MemberSummary {
  aeaMemberId: string;
  name: string;
  department: string;
  year: string;
  joinedAt: string;
}

const summarySelect = {
  aeaMemberId: true,
  name: true,
  department: true,
  year: true,
  joinedAt: true,
} satisfies Prisma.MemberSelect;

function toSummary(m: Prisma.MemberGetPayload<{ select: typeof summarySelect }>): MemberSummary {
  return { ...m, joinedAt: m.joinedAt.toISOString() };
}

export class MemberInputError extends Error {}

export interface RegistrationInput {
  name: string;
  department: Department;
  year: Year;
  motivation: string | null;
}

/** Validates the join form body. Throws MemberInputError with a message for the visitor. */
export function parseRegistration(body: unknown): RegistrationInput {
  const b = (body ?? {}) as Record<string, unknown>;
  const name = typeof b.name === "string" ? cleanName(b.name) : "";
  const motivation = typeof b.motivation === "string" ? b.motivation.trim() : "";

  if (name.length < 1 || name.length > NAME_MAX) throw new MemberInputError(`Enter your name (up to ${NAME_MAX} characters).`);
  if (!isDepartment(b.department)) throw new MemberInputError("Choose a department from the list.");
  if (!isYear(b.year)) throw new MemberInputError("Choose a year of study from the list.");
  if (motivation.length > MOTIVATION_MAX) throw new MemberInputError(`Keep the message under ${MOTIVATION_MAX} characters.`);

  return { name, department: b.department, year: b.year, motivation: motivation || null };
}

/**
 * Next AEA-YYYY-NNNN ID. The upsert locks the year's counter row until the
 * transaction ends, so two people joining at once never get the same number.
 */
async function nextMemberId(tx: Prisma.TransactionClient): Promise<string> {
  const year = new Date().getUTCFullYear();
  const [row] = await tx.$queryRaw<{ last_seq: number }[]>`
    insert into member_id_counters (year, last_seq) values (${year}, 1)
    on conflict (year) do update set last_seq = member_id_counters.last_seq + 1
    returning last_seq`;
  return `AEA-${year}-${String(row.last_seq).padStart(4, "0")}`;
}

/** Links an unlinked member with this email to the sign-in account. Returns true if it linked one. */
export async function linkMemberByEmail(userId: string, email: string): Promise<boolean> {
  const alreadyLinked = await prisma.member.findUnique({ where: { userId }, select: { id: true } });
  if (alreadyLinked) return false;
  const { count } = await prisma.member.updateMany({
    where: { email: email.trim().toLowerCase(), userId: null },
    data: { userId },
  });
  return count > 0;
}

interface SessionUser {
  id: string;
  email: string;
  emailVerified: boolean;
}

/** The member record for a signed-in user, linking it by email first if needed. */
export async function getMemberForUser(user: SessionUser): Promise<MemberSummary | null> {
  let member = await prisma.member.findUnique({ where: { userId: user.id }, select: summarySelect });
  if (!member && user.emailVerified && (await linkMemberByEmail(user.id, user.email))) {
    member = await prisma.member.findUnique({ where: { userId: user.id }, select: summarySelect });
  }
  return member ? toSummary(member) : null;
}

export class MemberConflictError extends Error {}

/**
 * Registers the signed-in user as a member, approved at once. If they already are one
 * (signed up before, or imported with the same email), returns that record instead.
 */
export async function registerMember(
  user: SessionUser,
  input: RegistrationInput,
): Promise<{ member: MemberSummary; alreadyRegistered: boolean }> {
  if (!user.emailVerified) throw new MemberInputError("Verify your email before joining.");
  const email = user.email.trim().toLowerCase();

  const existing = await getMemberForUser(user);
  if (existing) return { member: existing, alreadyRegistered: true };

  const byEmail = await prisma.member.findUnique({ where: { email }, select: { userId: true } });
  if (byEmail?.userId && byEmail.userId !== user.id) {
    throw new MemberConflictError("This email is already linked to another account.");
  }

  try {
    const member = await prisma.$transaction(async (tx) => {
      const aeaMemberId = await nextMemberId(tx);
      const now = new Date();
      return tx.member.create({
        data: {
          aeaMemberId,
          userId: user.id,
          email,
          name: input.name,
          department: input.department,
          year: input.year,
          motivation: input.motivation,
          status: "approved",
          joinedAt: now,
          approvedAt: now,
        },
        select: summarySelect,
      });
    });
    return { member: toSummary(member), alreadyRegistered: false };
  } catch (error) {
    // Two requests from the same person at once: the second hits the unique
    // user/email constraint. Return what the first created.
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      const member = await getMemberForUser(user);
      if (member) return { member, alreadyRegistered: true };
    }
    throw error;
  }
}
