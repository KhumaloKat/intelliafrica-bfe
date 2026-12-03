"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { logoutAction } from "@/lib/auth/actions";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { site } from "@/lib/data";

export type HeaderUser = {
  name: string;
  role: "STUDENT" | "ADMIN";
} | null;

type NavChild = { label: string; href: string; note?: string };

type NavItem = {
  label: string;
  href: string;
  id?: string;
  image?: string;
  children?: NavChild[];
};

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Programmes", href: "/programmes" },
  { label: "Courses", href: "/courses" },
  { label: "Consulting", href: "/consulting" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header({ user }: { user: HeaderUser }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [sticky, setSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [navPath, setNavPath] = useState(pathname);
  const [openSub, setOpenSub] = useState<string | null>(null);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setOpenSub(null);
  }, []);

  if (navPath !== pathname) {
    setNavPath(pathname);
    setMobileOpen(false);
    setOpenSub(null);
  }

  useEffect(() => {
    const onScroll = () => {
      const subHeader = document.querySelector(".sub-header") as HTMLElement | null;
      const subHeight = subHeader?.offsetHeight ?? 0;
      const subBottom = subHeader
        ? Math.max(0, Math.round(subHeader.getBoundingClientRect().bottom))
        : 0;
      document.documentElement.style.setProperty("--ia-sub-header-height", `${subHeight}px`);
      document.documentElement.style.setProperty("--ia-sticky-top", `${subBottom}px`);

      const headerText = document.querySelector(".header-text") as HTMLElement | null;
      const header = document.querySelector("header") as HTMLElement | null;
      const box = headerText?.offsetHeight ?? 0;
      const headerHeight = header?.offsetHeight ?? 0;
      setSticky(window.scrollY >= Math.max(box - headerHeight, subHeight));

      if (!isHome) {
        return;
      }

      const scrollPos = window.scrollY + 80;
      let current = "top";
      for (const id of ["top", "courses"] as const) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 767) {
        setMobileOpen(false);
        setOpenSub(null);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scrollToHash = (hash: string) => {
    const target = document.querySelector(hash) as HTMLElement | null;
    if (!target) {
      return;
    }
    if (window.innerWidth < 991) {
      closeMobile();
    }
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const isStudentLms =
    Boolean(user?.role === "STUDENT" && pathname.startsWith("/student"));
  const courseMatch = pathname.match(/^\/student\/courses\/([^/]+)/);
  const currentCourseSlug = courseMatch?.[1];

  const lmsItems: NavItem[] = [
    { label: "Workspace", href: "/consultant" },
    { label: "Dashboard", href: "/student/dashboard" },
    { label: "My Courses", href: "/student/dashboard#my-courses" },
    ...(currentCourseSlug
      ? [
          {
            label: "Current Course",
            href: `/student/courses/${currentCourseSlug}`,
          },
        ]
      : []),
    { label: "Account", href: "/student/account" },
    { label: "Home", href: "/" },
  ];

  const navItems = isStudentLms ? lmsItems : NAV_ITEMS;

  const isActive = (item: NavItem) => {
    if (isStudentLms) {
      if (item.href === "/student/account") {
        return pathname === "/student/account";
      }
      if (item.href === "/student/dashboard") {
        return pathname === "/student/dashboard";
      }
      if (currentCourseSlug && item.href === `/student/courses/${currentCourseSlug}`) {
        return pathname.startsWith(`/student/courses/${currentCourseSlug}`);
      }
      return false;
    }
    if (item.href === "/") {
      return pathname === "/";
    }
    if (item.href === "/courses" || item.label === "Courses") {
      return pathname.startsWith("/courses");
    }
    if (item.href === "/programmes" || item.label === "Programmes") {
      return pathname.startsWith("/programmes");
    }
    if (item.href === "/consulting" || item.label === "Consulting") {
      return pathname.startsWith("/consulting");
    }
    if (
      (item.href === "/about" || item.label === "About") &&
      (pathname === "/about" || pathname.startsWith("/team"))
    ) {
      return true;
    }
    if (item.href === "/contact" && pathname === "/contact") {
      return true;
    }
    return pathname === item.href;
  };

  const headerClass = `header-area header-sticky${sticky ? " background-header" : ""}`;

  if (!isStudentLms) {
    return <PublicHeader user={user} />;
  }

  return (
    <header className={headerClass}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <nav className="main-nav">
              <Link
                href="/"
                className="logo"
                onClick={closeMobile}
              >
                <img src="/intelliafrica-logo.png" alt="" />
                <span>{site.name}</span>
              </Link>
              <ul className={`nav${mobileOpen ? " is-open" : ""}`}>
                {navItems.map((item) =>
                  item.children ? (
                    <li
                      key={item.label}
                      className={`has-sub ia-mega${openSub === item.label ? " is-open-sub" : ""}`}
                      onMouseEnter={() => {
                        if (window.innerWidth >= 992) {
                          setOpenSub(item.label);
                        }
                      }}
                      onMouseLeave={() => {
                        if (window.innerWidth >= 992) {
                          setOpenSub(null);
                        }
                      }}
                    >
                      <a
                        href={item.href}
                        className={isActive(item) ? "active" : undefined}
                        aria-haspopup="true"
                        aria-expanded={openSub === item.label}
                        onClick={(event) => {
                          if (window.innerWidth < 992) {
                            event.preventDefault();
                            setOpenSub((current) =>
                              current === item.label ? null : item.label,
                            );
                          } else {
                            closeMobile();
                          }
                        }}
                      >
                        {item.label}
                        <span className="ia-chevron" aria-hidden="true" />
                      </a>
                      <div className="ia-mega-panel">
                        <Link href={item.href} className="ia-mega-side" onClick={closeMobile}>
                          {item.image ? <img src={item.image} alt="" /> : null}
                          <strong>{item.label}</strong>
                        </Link>
                        <ul>
                          {item.children.map((child) => (
                            <li key={`${child.href}-${child.label}`}>
                              <Link href={child.href} onClick={closeMobile}>
                                <span>{child.label}</span>
                                {child.note ? <small>{child.note}</small> : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ) : (
                    <li key={item.label}>
                      {!isStudentLms && isHome && item.id ? (
                        <a
                          href={`#${item.id}`}
                          className={isActive(item) ? "active" : undefined}
                          onClick={(event) => {
                            event.preventDefault();
                            scrollToHash(`#${item.id}`);
                            setActiveSection(item.id ?? "top");
                          }}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className={isActive(item) ? "active" : undefined}
                          onClick={closeMobile}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ),
                )}
                {user?.role === "STUDENT" && !isStudentLms ? (
                  <li className="login-item">
                    <Link
                      href="/student/dashboard"
                      className={pathname.startsWith("/student") ? "active" : undefined}
                      onClick={closeMobile}
                    >
                      Dashboard
                    </Link>
                  </li>
                ) : null}
                {user?.role === "ADMIN" ? (
                  <li className="login-item">
                    <Link
                      href="/admin/dashboard"
                      className={pathname.startsWith("/admin") ? "active" : undefined}
                      onClick={closeMobile}
                    >
                      Admin
                    </Link>
                  </li>
                ) : null}
                {user ? (
                  <li className="logout-item">
                    <form action={logoutAction}>
                      <button type="submit">Logout</button>
                    </form>
                  </li>
                ) : (
                  <>
                    <li className="login-item">
                      <Link href="/login" onClick={closeMobile}>
                        Login
                      </Link>
                    </li>
                    <li className="nav-cta">
                      <Link href="/register" onClick={closeMobile}>
                        Get Started <span aria-hidden="true">›</span>
                      </Link>
                    </li>
                  </>
                )}
              </ul>
              <a
                className={`menu-trigger${mobileOpen ? " active" : ""}`}
                onClick={() => setMobileOpen((open) => !open)}
              >
                <span>Menu</span>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
