import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

// One client per server process. In development, Next.js reloads modules on every
// change, so keep the instance on globalThis instead of opening a new pool each time.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  // No connection is opened until the first query, so a missing DATABASE_URL (for
  // example during `next build`) only fails when the database is actually used.
  if (!process.env.DATABASE_URL) console.warn("DATABASE_URL is not set; database queries will fail.");
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
}

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
