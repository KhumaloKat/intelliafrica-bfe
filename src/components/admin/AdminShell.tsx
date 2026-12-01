"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { logoutAction } from "@/lib/auth/actions";
import { site } from "@/lib/data";

const NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "fa-th-large" },
  { href: "/admin/courses", label: "Courses", icon: "fa-graduation-cap" },
  { href: "/admin/workspace", label: "Workspace", icon: "fa-briefcase" },
  { href: "/admin/learning-paths", label: "Learning paths", icon: "fa-road" },
  { href: "/admin/students", label: "Students", icon: "fa-users" },
  { href: "/admin/enrollments", label: "Enrollments", icon: "fa-id-card" },
  { href: "/admin/enrollment-requests", label: "Requests", icon: "fa-clipboard" },
  { href: "/admin/messages", label: "Messages", icon: "fa-envelope" },
  { href: "/admin/team", label: "Team", icon: "fa-sitemap" },
];

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function AdminShell({
  name,
  email,
  unreadMessages,
  children,
}: {
  name: string;
  email: string;
  unreadMessages: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const firstName = name.split(/\s+/).filter(Boolean)[0] || "Admin";

  return (
    <div className={`admin-app${open ? " is-nav-open" : ""}`}>
      <aside className="admin-sidebar">
        <Link href="/" className="admin-brand" onClick={() => setOpen(false)} title={site.name}>
          <img src="/intelliafrica-logo.png" alt="" />
          <span>{site.name}</span>
        </Link>
        <nav>
          {NAV.map((item) => {
            const active =
              item.href === "/admin/dashboard"
                ? pathname === item.href
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "is-active" : undefined}
                title={item.label}
                onClick={() => setOpen(false)}
              >
                <i className={`fa ${item.icon}`} aria-hidden="true" />
                <span>{item.label}</span>
                {item.href === "/admin/messages" && unreadMessages > 0 ? (
                  <em className="admin-nav-badge">{unreadMessages}</em>
                ) : null}
              </Link>
            );
          })}
        </nav>
        <div className="admin-sidebar-foot">
          <Link href="/" title="Public site" onClick={() => setOpen(false)}>
            <i className="fa fa-globe" aria-hidden="true" />
            <span>Public site</span>
          </Link>
          <form action={logoutAction}>
            <button type="submit" title="Logout">
              <i className="fa fa-sign-out" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </form>
        </div>
      </aside>
      {open ? (
        <button
          type="button"
          className="admin-backdrop"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      ) : null}
      <div className="admin-frame">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-menu-btn"
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
          <form className="admin-search" action="/admin/courses" method="get">
            <i className="fa fa-search" aria-hidden="true" />
            <input name="q" placeholder="Search courses" aria-label="Search courses" />
          </form>
          <p className="admin-hello">
            <strong>Hello, {firstName}</strong>
            <span>See what is happening in real time.</span>
          </p>
          <div className="admin-top-actions">
            <Link
              href="/admin/messages"
              className="admin-bell"
              title="Messages"
              aria-label={
                unreadMessages > 0 ? `${unreadMessages} unread messages` : "Messages"
              }
            >
              <i className="fa fa-bell" aria-hidden="true" />
              {unreadMessages > 0 ? <em>{unreadMessages}</em> : null}
            </Link>
            <div className="admin-user">
              <span className="admin-avatar" aria-hidden="true">
                {initials(name)}
              </span>
              <span>
                <strong>{name}</strong>
                <small>{email}</small>
              </span>
            </div>
          </div>
        </header>
        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}
