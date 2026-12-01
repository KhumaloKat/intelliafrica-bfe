import { requireStudent } from "@/lib/auth/guards";
import { StudentDashboard } from "@/components/student/StudentDashboard";
import { site } from "@/lib/data";
import {
  getStudentEnrollmentStats,
  getStudentEnrollments,
} from "@/lib/server/enrollments";
import { listProjects } from "@/lib/server/consultant";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Student dashboard",
  description: `${site.name} student courses and enrolment.`,
};

export default async function StudentDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ enrolled?: string }>;
}) {
  const session = await requireStudent();
  const { enrolled } = await searchParams;
  const userId = session.user.id;
  const account = await prisma.user.findUnique({
    where: { id: userId },
    select: { isEmailVerified: true, image: true },
  });

  const [stats, enrollments, projects] = await Promise.all([
    getStudentEnrollmentStats(userId),
    getStudentEnrollments(userId),
    listProjects(userId),
  ]);

  return (
    <StudentDashboard
      name={session.user.name ?? ""}
      email={session.user.email ?? ""}
      image={account?.image ?? null}
      stats={stats}
      enrollments={enrollments}
      justEnrolled={enrolled === "1"}
      isEmailVerified={account?.isEmailVerified ?? false}
      projects={projects.map((project) => ({
        id: project.id,
        title: project.title,
        status: project.status,
        domain: project.programme.slug,
        programme: project.programme.shortName,
        client: project.client.name,
        stage: project.currentStage
          ? `${project.currentStage.number} ${project.currentStage.title}`
          : null,
      }))}
    />
  );
}