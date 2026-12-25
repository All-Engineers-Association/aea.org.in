// Imports members from the old site's MongoDB export (database aeaclub, collection members).
//
//   pnpm import:members <export.json> [--exclude AEA-2026-0082,AEA-2026-0083] [--apply]
//
// Without --apply it only checks the export and prints what would happen. With --apply it
// writes everything in one transaction and skips members already in the database (same
// MongoDB _id, member ID or email), so running it again with a newer export is safe.
//
// It prints counts and member IDs only, never names or emails.

import { readFileSync } from "node:fs";
import { config } from "dotenv";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { MEMBER_ID_PATTERN, MOTIVATION_MAX, NAME_MAX, cleanName, isDepartment, isYear } from "../src/lib/member-options";

config({ path: [".env.local", ".env"], quiet: true });

type MongoDate = { $date: string } | string | null | undefined;

interface LegacyMember {
  _id?: { $oid?: string };
  memberId?: string;
  name?: string;
  email?: string;
  department?: string;
  year?: string;
  motivation?: string | null;
  status?: string;
  joinedAt?: MongoDate;
  approvedAt?: MongoDate;
}

interface Row {
  legacyMongoId: string;
  aeaMemberId: string;
  name: string;
  email: string;
  department: string;
  year: string;
  motivation: string | null;
  status: "approved";
  joinedAt: Date;
  approvedAt: Date;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseArgs(argv: string[]) {
  const args = { file: "", exclude: new Set<string>(), apply: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--apply") args.apply = true;
    else if (arg === "--exclude") {
      for (const id of (argv[++i] ?? "").split(",")) if (id.trim()) args.exclude.add(id.trim().toUpperCase());
    } else if (!args.file) args.file = arg;
    else throw new Error(`Unexpected argument: ${arg}`);
  }
  if (!args.file) throw new Error("Usage: pnpm import:members <export.json> [--exclude ID,...] [--apply]");
  return args;
}

function toDate(value: MongoDate): Date | null {
  const raw = typeof value === "object" && value !== null ? value.$date : value;
  if (!raw) return null;
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? null : date;
}

function readExport(file: string): LegacyMember[] {
  const text = readFileSync(file, "utf8").trim();
  // mongoexport writes either a JSON array (--jsonArray) or one document per line.
  const data: unknown = text.startsWith("[")
    ? JSON.parse(text)
    : text
        .split(/\r?\n/)
        .filter((line) => line.trim())
        .map((line) => JSON.parse(line));
  if (!Array.isArray(data)) throw new Error("The export is not a list of members.");
  return data as LegacyMember[];
}

function normalise(doc: LegacyMember): { row?: Row; problems: string[] } {
  const problems: string[] = [];
  const aeaMemberId = String(doc.memberId ?? "").trim().toUpperCase();
  const name = cleanName(String(doc.name ?? ""));
  const email = String(doc.email ?? "").trim().toLowerCase();
  const motivation = String(doc.motivation ?? "").trim();
  const joinedAt = toDate(doc.joinedAt);

  if (!doc._id?.$oid) problems.push("missing _id");
  if (!MEMBER_ID_PATTERN.test(aeaMemberId)) problems.push("bad memberId");
  if (name.length < 1 || name.length > NAME_MAX) problems.push("name length");
  if (!EMAIL.test(email)) problems.push("bad email");
  if (!isDepartment(doc.department)) problems.push(`unknown department "${doc.department}"`);
  if (!isYear(doc.year)) problems.push(`unknown year "${doc.year}"`);
  if (motivation.length > MOTIVATION_MAX) problems.push(`motivation over ${MOTIVATION_MAX} characters`);
  if (doc.status === "rejected") problems.push("rejected member (decide by hand)");
  else if (doc.status !== "approved" && doc.status !== "pending") problems.push(`unknown status "${doc.status}"`);
  if (!joinedAt) problems.push("bad joinedAt");

  if (problems.length || !joinedAt || !doc._id?.$oid) return { problems };
  return {
    problems,
    row: {
      legacyMongoId: doc._id.$oid,
      aeaMemberId,
      name,
      email,
      department: String(doc.department),
      year: String(doc.year),
      motivation: motivation || null,
      // There is no approval step any more: pending members are approved, dated when they joined.
      status: "approved",
      joinedAt,
      approvedAt: toDate(doc.approvedAt) ?? joinedAt,
    },
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const docs = readExport(args.file);

  const rows: Row[] = [];
  const problems: string[] = [];
  const excluded: string[] = [];
  const idFloor = new Map<number, number>();
  let pendingApproved = 0;

  for (const doc of docs) {
    const id = String(doc.memberId ?? "").trim().toUpperCase();
    // Every ID the old site issued counts, excluded ones too, so new IDs never reuse one.
    const match = MEMBER_ID_PATTERN.exec(id);
    if (match) idFloor.set(Number(match[1]), Math.max(idFloor.get(Number(match[1])) ?? 0, Number(match[2])));

    if (args.exclude.has(id)) {
      excluded.push(id);
      continue;
    }
    const { row, problems: p } = normalise(doc);
    if (!row) {
      problems.push(`${id || "(no memberId)"}: ${p.join(", ")}`);
      continue;
    }
    if (doc.status === "pending") pendingApproved++;
    rows.push(row);
  }

  for (const key of ["aeaMemberId", "email", "legacyMongoId"] as const) {
    const seen = new Map<string, string>();
    for (const row of rows) {
      const first = seen.get(row[key]);
      if (first) problems.push(`${row.aeaMemberId}: same ${key} as ${first}`);
      else seen.set(row[key], row.aeaMemberId);
    }
  }
  const missingExcludes = [...args.exclude].filter((id) => !excluded.includes(id));

  console.log(`Records in export:   ${docs.length}`);
  console.log(`Excluded:            ${excluded.length}${excluded.length ? ` (${excluded.join(", ")})` : ""}`);
  console.log(`Ready to import:     ${rows.length}`);
  console.log(`Pending -> approved: ${pendingApproved}`);
  console.log(`Highest ID per year: ${JSON.stringify(Object.fromEntries(idFloor))}`);
  if (missingExcludes.length) console.log(`Excluded IDs not in export: ${missingExcludes.join(", ")}`);

  if (problems.length) {
    console.error("\nFix these before importing:");
    for (const line of problems) console.error(`  ${line}`);
    process.exitCode = 1;
    return;
  }
  if (!args.apply) {
    console.log("\nDry run: nothing written. Add --apply to import.");
    return;
  }

  const url = process.env.DIRECT_DATABASE_URL ?? process.env.DATABASE_URL;
  if (!url) throw new Error("Set DATABASE_URL (or DIRECT_DATABASE_URL) in .env.local first.");
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });

  try {
    const result = await prisma.$transaction(async (tx) => {
      const existing = await tx.member.findMany({
        where: {
          OR: [
            { legacyMongoId: { in: rows.map((r) => r.legacyMongoId) } },
            { aeaMemberId: { in: rows.map((r) => r.aeaMemberId) } },
            { email: { in: rows.map((r) => r.email) } },
          ],
        },
        select: { legacyMongoId: true, aeaMemberId: true, email: true },
      });
      const taken = new Set(existing.flatMap((m) => [m.legacyMongoId, m.aeaMemberId, m.email]));
      const toInsert = rows.filter((r) => !taken.has(r.legacyMongoId) && !taken.has(r.aeaMemberId) && !taken.has(r.email));
      const skipped = rows.filter((r) => !toInsert.includes(r)).map((r) => r.aeaMemberId);

      const { count } = await tx.member.createMany({ data: toInsert });

      // Move each year's counter past every ID in use or ever issued, so the next
      // member continues the sequence.
      const inUse = await tx.member.findMany({ select: { aeaMemberId: true } });
      const floor = new Map(idFloor);
      for (const { aeaMemberId } of inUse) {
        const m = MEMBER_ID_PATTERN.exec(aeaMemberId);
        if (m) floor.set(Number(m[1]), Math.max(floor.get(Number(m[1])) ?? 0, Number(m[2])));
      }
      for (const [year, seq] of floor) {
        await tx.$executeRaw`
          insert into member_id_counters (year, last_seq) values (${year}, ${seq})
          on conflict (year) do update set last_seq = greatest(member_id_counters.last_seq, excluded.last_seq)`;
      }
      return { inserted: count, skipped };
    }, { maxWait: 30_000, timeout: 120_000 }); // remote databases can be slow; the default is 5 s

    console.log(`\nImported: ${result.inserted}`);
    console.log(
      `Skipped (already in the database): ${result.skipped.length}${result.skipped.length ? ` (${result.skipped.join(", ")})` : ""}`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
