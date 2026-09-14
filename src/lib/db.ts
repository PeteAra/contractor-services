import { copyFileSync, existsSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

function prepareDatabaseUrl() {
  if (!process.env.VERCEL) return;
  const bundled = path.join(process.cwd(), "prisma", "dev.db");
  const writable = "/tmp/turnkey.db";
  if (existsSync(bundled) && !existsSync(writable)) {
    copyFileSync(bundled, writable);
  }
  if (existsSync(writable)) {
    process.env.DATABASE_URL = `file:${writable}`;
  }
}

prepareDatabaseUrl();

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
