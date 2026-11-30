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

function isLocalDatabaseHost(hostname: string) {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

function connectionStringForPool(value: string | undefined) {
  if (!value) return value;
  const url = new URL(value);
  if (isLocalDatabaseHost(url.hostname)) {
    url.searchParams.set("sslmode", "disable");
  } else {
    url.searchParams.set("uselibpqcompat", "true");
    url.searchParams.set("sslmode", "require");
  }
  return url.toString();
}

function createPrisma() {
  const rawUrl = readEnv("DATABASE_URL");
  const localDb = rawUrl ? isLocalDatabaseHost(new URL(rawUrl).hostname) : false;
  const connectionString = connectionStringForPool(rawUrl);
  const pool =
    globalForPrisma.pool ??
    new Pool({
      connectionString,
      max: 1,
      ssl: localDb ? false : { rejectUnauthorized: false },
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
