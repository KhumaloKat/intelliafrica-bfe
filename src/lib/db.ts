import "server-only";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  pool?: Pool;
};

function readEnv(name: string) {
  return process.env[name];
}

function connectionStringForPool(value: string | undefined) {
  if (!value) return value;
  const url = new URL(value);
  url.searchParams.set("uselibpqcompat", "true");
  url.searchParams.set("sslmode", "require");
  return url.toString();
}

function createPrisma() {
  const connectionString = connectionStringForPool(readEnv("DATABASE_URL"));
  const pool =
    globalForPrisma.pool ??
    new Pool({
      connectionString,
      max: 1,
      ssl: { rejectUnauthorized: false },
    });
  pool.on("error", () => {
    // The hosted pooler closes idle sockets. The next query opens a new one.
  });
  if (!globalForPrisma.pool) {
    globalForPrisma.pool = pool;
  }
  return new PrismaClient({
    adapter: new PrismaPg(pool),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrisma();
globalForPrisma.prisma = prisma;
