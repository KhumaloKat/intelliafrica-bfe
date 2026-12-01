import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin/AdminForm";
import { enrolStudentAction } from "@/lib/admin/enrollment-actions";
import { formatAdminDate } from "@/lib/admin/format";
import {
  attachEnrollmentProgress,
  getAdminCourseOptions,
  getAdminUser,
} from "@/lib/server/admin";

export default async function AdminStudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [user, courses] = await Promise.all([
    getAdminUser(id),
    getAdminCourseOptions(),
  ]);
  if (!user) {
    notFound();
  }
  const enrollments = await attachEnrollmentProgress(user.enrollments);

  return (
    <>
      <p>
        <Link href="/admin/students">Back to students</Link>
      </p>
      <h1>{user.name}</h1>
      <section className="admin-card">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
        <p><strong>Joined:</strong> {formatAdminDate(user.createdAt)}</p>
      </section>
      {user.role === "STUDENT" ? (
        <section className="admin-card">
          <h2>Enrol on a course</h2>
          <AdminForm action={enrolStudentAction} submitLabel="Enrol">
            <input type="hidden" name="userId" value={user.id} />
            <label>
              Course
              <select name="courseId" required defaultValue="">
                <option value="" disabled>
                  Choose course
                </option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                    {course.published ? "" : " (draft)"}
                  </option>
                ))}
              </select>
            </label>
          </AdminForm>
        </section>
      ) : null}
      <section className="admin-card">
        <h2>Enrollments</h2>
        {enrollments.length === 0 ? (
          <p className="admin-empty">No enrollments.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Status</th>
                  <th>Enrolled</th>
                  <th>Completed</th>
                  <th>Progress</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.map((enrollment) => (
                  <tr key={enrollment.id}>
                    <td>{enrollment.course.title}</td>
                    <td>{enrollment.status}</td>
                    <td>{formatAdminDate(enrollment.enrolledAt)}</td>
                    <td>
                      {enrollment.completedAt ? formatAdminDate(enrollment.completedAt) : "—"}
                    </td>
                    <td>
                      {enrollment.progress.completedLessons}/{enrollment.progress.totalLessons}{" "}
                      ({enrollment.progress.percent}%)
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
