import Link from "next/link";
import type { EnrollmentStatus } from "@prisma/client";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { AdminForm } from "@/components/admin/AdminForm";
import { enrolStudentAction, setEnrollmentStatus } from "@/lib/admin/enrollment-actions";
import { formatAdminDate } from "@/lib/admin/format";
import {
  getAdminCourseOptions,
  getAdminStudentOptions,
  listAdminEnrollments,
} from "@/lib/server/admin";

export default async function AdminEnrollmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; courseId?: string; status?: string }>;
}) {
  const params = await searchParams;
  const status =
    params.status === "ACTIVE" ||
    params.status === "COMPLETED" ||
    params.status === "CANCELLED"
      ? (params.status as EnrollmentStatus)
      : "";
  const [courses, students, enrollments] = await Promise.all([
    getAdminCourseOptions(),
    getAdminStudentOptions(),
    listAdminEnrollments({
      q: params.q?.trim(),
      courseId: params.courseId || undefined,
      status,
    }),
  ]);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Enrollments</h1>
          <p>Progress is calculated from published lesson completion.</p>
        </div>
      </div>
      <form className="admin-filters" method="get">
        <input name="q" defaultValue={params.q ?? ""} placeholder="Search student" />
        <select name="courseId" defaultValue={params.courseId ?? ""}>
          <option value="">All courses</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>
        <select name="status" defaultValue={status}>
          <option value="">All statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        <button className="admin-btn-secondary" type="submit">
          Filter
        </button>
      </form>
      <section className="admin-card">
        <h2>Enrol a student</h2>
        <p className="admin-muted">
          Staff can grant course access without a public request. Contact messages stay in
          Messages.
        </p>
        <AdminForm action={enrolStudentAction} submitLabel="Enrol">
          <label>
            Student
            <select name="userId" required defaultValue="">
              <option value="" disabled>
                Choose student
              </option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name} ({student.email})
                </option>
              ))}
            </select>
          </label>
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
      <div className="admin-table-wrap admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Status</th>
              <th>Enrolled</th>
              <th>Completed</th>
              <th>Progress</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((enrollment) => (
              <tr key={enrollment.id}>
                <td>
                  <Link href={`/admin/students/${enrollment.user.id}`}>
                    {enrollment.user.name}
                  </Link>
                  <div className="admin-muted">{enrollment.user.email}</div>
                </td>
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
                <td>
                  {enrollment.status === "ACTIVE" ? (
                    <ConfirmSubmit
                      action={setEnrollmentStatus}
                      message="Cancel this enrollment? The student will lose access until it is reactivated."
                    >
                      <input type="hidden" name="enrollmentId" value={enrollment.id} />
                      <input type="hidden" name="status" value="CANCELLED" />
                      <button type="submit">Cancel</button>
                    </ConfirmSubmit>
                  ) : null}
                  {enrollment.status === "CANCELLED" ? (
                    <form action={setEnrollmentStatus}>
                      <input type="hidden" name="enrollmentId" value={enrollment.id} />
                      <input type="hidden" name="status" value="ACTIVE" />
                      <button type="submit">Reactivate</button>
                    </form>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
