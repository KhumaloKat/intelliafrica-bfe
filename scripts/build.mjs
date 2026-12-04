import { spawnSync } from "node:child_process";

const placeholder =
  "postgresql://postgres:postgres@127.0.0.1:5432/intelli_africa?schema=public";

function run(command, args, env = process.env) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    env,
    shell: true,
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
const hasDatabase = databaseUrl.length > 0;

if (!hasDatabase) {
  console.warn(
    "DATABASE_URL is empty. Generating the Prisma client with a placeholder and skipping migrations. Set DATABASE_URL in the host environment, then redeploy, so the site can reach Postgres.",
  );
}

run("npx", ["prisma", "generate"], {
  ...process.env,
  DATABASE_URL: hasDatabase ? databaseUrl : placeholder,
});

if (hasDatabase) {
  run("npx", ["prisma", "migrate", "deploy"]);
  run("npx", ["tsx", "prisma/seed-catalogue.ts"]);
  run("npx", ["tsx", "prisma/seed-programmes.ts"]);
  run("npx", ["tsx", "prisma/seed-bfe-modules.ts"]);
  run("npx", ["tsx", "prisma/seed-bfe-lessons.ts"]);
  run("npx", ["tsx", "prisma/seed-team.ts"]);
}

run("npx", ["next", "build"]);
