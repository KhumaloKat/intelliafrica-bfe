import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { EnrollmentCourseCard } from "@/components/student/EnrollmentCourseCard";
import { ProfilePhotoField } from "@/components/student/ProfilePhotoField";
import type { StudentEnrollmentRecord } from "@/lib/server/enrollments";

type StudentProjectSummary = {
  id: string;
  title: string;
  status: string;
  domain: string;
  programme: string;
  client: string;
  stage: string | null;
};

type StudentDashboardProps = {
  name: string;
  email: string;
  image: string | null;
  stats: {
    total: number;
    active: number;
    completed: number;
  };
  enrollments: StudentEnrollmentRecord[];
  justEnrolled: boolean;
  isEmailVerified: boolean;
  projects: StudentProjectSummary[];
};

export function StudentDashboard({
  name,
  email,
  image,
  stats,
  enrollments,
  justEnrolled,
  isEmailVerified,
  projects,
}: StudentDashboardProps) {
  return (
    <>
      <section className="heading-page header-text student-dashboard-heading" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Student area</h6>
              <h2>Dashboard</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="meetings-page student-dashboard-page">
        <div className="container">
          {justEnrolled ? (
            <p className="enrol-banner" role="status">
              You&apos;re enrolled in this course.
            </p>
          ) : null}
          <div className="row">
            <div className="col-lg-12">
              <div className="account-panel student-summary-panel" id="account">
                <div className="student-summary-copy">
                  <h3>Your account</h3>
                  <p>
                    <strong>Name:</strong> {name}
                  </p>
                  <p>
                    <strong>Email:</strong> {email}
                  </p>
                  <p>
                    <span className={`verify-status-badge ${isEmailVerified ? "is-verified" : "is-pending"}`}>
                      {isEmailVerified ? "Email verified" : "Email not verified"}
                    </span>
                  </p>
                </div>
                <ProfilePhotoField image={image} name={name} />
                <p>
                  <Link href="/consultant">Open consultant workspace</Link>
                </p>
                {projects.length > 0 ? (
                  <div className="student-project-list">
                    <h4>Client projects</h4>
                    <ul>
                      {projects.map((project) => (
                        <li key={project.id}>
                          <Link href={`/consultant/${project.domain}/projects/${project.id}`}>
                            {project.title}
                          </Link>
                          <span>
                            {project.client} · {project.programme}
                            {project.stage ? ` · ${project.stage}` : ""} · {project.status}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div className="enrollment-stats">
                  <p>
                    <strong>Total enrolled courses:</strong> {stats.total}
                  </p>
                  <p>
                    <strong>Active courses:</strong> {stats.active}
                  </p>
                  <p>
                    <strong>Completed courses:</strong> {stats.completed}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <h3 className="student-courses-heading" id="my-courses">
                My Courses
              </h3>
            </div>
            {enrollments.length === 0 ? (
              <div className="col-lg-12">
                <p className="student-empty-copy">
                  You are not enrolled in any courses yet. Browse the public
                  catalogue and choose Enrol Now.
                </p>
                <div className="main-button-red">
                  <Link href="/courses">Browse courses</Link>
                </div>
              </div>
            ) : (
              enrollments.map((enrollment) => (
                <EnrollmentCourseCard
                  key={enrollment.id}
                  enrollment={enrollment}
                />
              ))
            )}
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
