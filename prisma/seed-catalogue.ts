import { PrismaClient } from "@prisma/client";

export async function seedCatalogueCourses(prisma: PrismaClient) {
  const unpublishedPaths = await prisma.learningPath.updateMany({
    data: { published: false },
  });
  const unpublishedCourses = await prisma.course.updateMany({
    where: { programmeId: null },
    data: { published: false },
  });

  console.log(
    `Unpublished ${unpublishedCourses.count} courses and ${unpublishedPaths.count} learning paths. Cloud catalogue removed from the public site.`,
  );
}

async function main() {
  const prisma = new PrismaClient();
  try {
    await seedCatalogueCourses(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

const invokedDirectly = process.argv[1]?.includes("seed-catalogue");
if (invokedDirectly) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
