import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { seedCatalogueCourses } from "./seed-catalogue";
import { seedProgrammes } from "./seed-programmes";
import { seedBfeModules } from "./seed-bfe-modules";
import { seedBfeLessons } from "./seed-bfe-lessons";
import { seedTeamMembers } from "./seed-team";
import { seedStudents } from "./seed-students";

const prisma = new PrismaClient();

async function main() {
  await seedCatalogueCourses(prisma);
  await seedProgrammes(prisma);
  await seedBfeModules(prisma);
  await seedBfeLessons(prisma);

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (adminEmail && adminPassword) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await prisma.user.upsert({
      where: { email: adminEmail },
      create: {
        name: "Administrator",
        email: adminEmail,
        passwordHash,
        role: "ADMIN",
        isEmailVerified: true,
        emailVerified: new Date(),
      },
      update: {
        passwordHash,
        role: "ADMIN",
        isEmailVerified: true,
      },
    });
    console.log(`Admin user upserted: ${adminEmail}`);
  } else {
    console.log("ADMIN_EMAIL / ADMIN_PASSWORD not set; skipped admin seed.");
  }

  await seedTeamMembers(prisma);
  await seedStudents(prisma);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
