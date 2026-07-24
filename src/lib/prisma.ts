import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Prisma 7 is engine-less: a driver adapter owns the actual connection.
// PrismaPg wraps node-postgres and works identically for local Postgres
// (Docker) and hosted Postgres (Neon) — only the connection string changes.
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Copy .env.example to .env.");
}

const adapter = new PrismaPg({ connectionString });

// Reuse a single client across hot-reloads in dev to avoid exhausting
// connections (Next.js re-evaluates modules on every change).
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
