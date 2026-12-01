import Link from "next/link";
import { getAdminDashboardData } from "@/lib/server/admin";
import { formatAdminDate } from "@/lib/admin/format";
import { requireAdmin } from "@/lib/auth/guards";
import { site } from "@/lib/data";

export const metadata = {
  title: "Admin dashboard",
  description: `${site.name} administration overview.`,
};

function greeting(date: Date) {
  const hour = date.getHours();
  if (hour < 12) {
    return "Good morning";
  }
  if (hour < 18) {
    return "Good afternoon";
  }
  return "Good evening";
}

function funnelMax(values: number[]) {
  return Math.max(1, ...values);
}

export default async function AdminDashboardPage() {
  const [{ user }, { stats, recentEnrollments, recentMessages }] = await Promise.all([
    requireAdmin(),
    getAdminDashboardData(),
  ]);
  const firstName = user.name.split(/\s+/).filter(Boolean)[0] || "Admin";
  const now = new Date();
  const funnel = [
    { label: "New", value: stats.trainingRequestsNew, tone: "blue" },
    { label: "Contacted", value: stats.trainingRequestsContacted, tone: "blue" },
    { label: "Quoted", value: stats.trainingRequestsQuoted, tone: "orange" },
    { label: "Approved", value: stats.trainingRequestsApproved, tone: "green" },
    { label: "Rejected", value: stats.trainingRequestsRejected, tone: "red" },
  ];
  const funnelPeak = funnelMax(funnel.map((item) => item.value));
  const kpis = [
    {
      label: "Active students",
      value: stats.totalStudents,
      hint: "Learner accounts",
      icon: "fa-users",
      href: "/admin/students",
    },
    {
      label: "Published courses",
      value: stats.publishedCourses,
      hint: `${stats.draftCourses} in draft`,
      icon: "fa-graduation-cap",
      href: "/admin/courses",
    },
    {
      label: "Active enrollments",
      value: stats.activeEnrollments,
      hint: `${stats.totalEnrollments} total`,
      icon: "fa-id-card",
      href: "/admin/enrollments",
    },
    {
      label: "Completed",
      value: stats.completedEnrollments,
      hint: "Finished programmes",
      icon: "fa-check-circle",
      href: "/admin/enrollments",
    },
    {
      label: "Unread messages",
      value: stats.unreadMessages,
      hint: "Contact inbox",
      icon: "fa-envelope",
      href: "/admin/messages",
    },
    {
      label: "New requests",
      value: stats.trainingRequestsNew,
      hint: `${stats.trainingRequestsTotal} total requests`,
      icon: "fa-clipboard",
      href: "/admin/enrollment-requests",
    },
    {
      label: "Clients",
      value: stats.clientCount,
      hint: "Student-owned sites",
      icon: "fa-building",
      href: "/admin/workspace",
    },
    {
      label: "Projects",
      value: stats.projectCount,
      hint: `${stats.handoverProjects} at handover`,
      icon: "fa-briefcase",
      href: "/admin/workspace",
    },
  ];

  return (
    <>
      <div className="admin-dash-head">
        <div>
          <h1>
            {greeting(now)}, {firstName}
          </h1>
          <p>See training, enrollments, consultant jobs, and messages.</p>
        </div>
        <div className="admin-dash-pills">
          <span>
            {stats.totalEnrollments} enrollments created
          </span>
          <span className={stats.unreadMessages > 0 ? "is-down" : "is-up"}>
            {stats.unreadMessages} unread messages
          </span>
        </div>
      </div>
      <div className="admin-kpi-grid">
        {kpis.map((kpi) => (
          <Link key={kpi.label} href={kpi.href} className="admin-kpi">
            <span className="admin-kpi-icon" aria-hidden="true">
              <i className={`fa ${kpi.icon}`} />
            </span>
            <span className="admin-kpi-label">{kpi.label}</span>
            <strong>{kpi.value}</strong>
            <small>{kpi.hint}</small>
          </Link>
        ))}
      </div>
      <div className="admin-dash-grid">
        <section className="admin-card">
          <div className="admin-page-head">
            <div>
              <h2>Training requests</h2>
              <p className="admin-muted">Pipeline by status</p>
            </div>
            <Link href="/admin/enrollment-requests">View all</Link>
          </div>
          <ul className="admin-funnel">
            {funnel.map((item) => (
              <li key={item.label}>
                <div>
                  <strong>{item.label}</strong>
                  <span>{item.value}</span>
                </div>
                <div className="admin-funnel-track">
                  <b
                    className={`is-${item.tone}`}
                    style={{ width: `${Math.round((item.value / funnelPeak) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className="admin-card">
          <div className="admin-page-head">
            <h2>Recent enrollments</h2>
            <Link href="/admin/enrollments">View all</Link>
          </div>
          {recentEnrollments.length === 0 ? (
            <p className="admin-empty">No enrollments yet.</p>
          ) : (
            <ul className="admin-feed">
              {recentEnrollments.slice(0, 6).map((enrollment) => (
                <li key={enrollment.id}>
                  <div>
                    <strong>{enrollment.user.name}</strong>
                    <span>{enrollment.course.title}</span>
                  </div>
                  <em>{formatAdminDate(enrollment.enrolledAt)}</em>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="admin-card admin-dash-span">
          <div className="admin-page-head">
            <h2>Recent messages</h2>
            <Link href="/admin/messages">View all</Link>
          </div>
          {recentMessages.length === 0 ? (
            <p className="admin-empty">No contact messages yet.</p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Subject</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentMessages.map((message) => (
                    <tr key={message.id}>
                      <td>
                        {message.name}
                        <div className="admin-muted">{message.email}</div>
                      </td>
                      <td>{message.subject}</td>
                      <td>{message.status === "NEW" ? "Unread" : "Read"}</td>
                      <td>{formatAdminDate(message.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
