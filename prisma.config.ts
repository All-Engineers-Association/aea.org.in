// Prisma CLI config (migrations, generate, studio). The app itself connects in src/lib/prisma.ts.
import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Same files Next.js reads, most specific first.
config({ path: [".env.local", ".env"], quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Migrations need a direct (non-pooled) connection; fall back to DATABASE_URL (also when empty).
    url: process.env.DIRECT_DATABASE_URL || process.env.DATABASE_URL,
  },
});
