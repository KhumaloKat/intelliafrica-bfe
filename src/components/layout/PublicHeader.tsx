"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logoutAction } from "@/lib/auth/actions";
import { programmes, site } from "@/lib/data";
import type { HeaderUser } from "@/components/layout/Header";

export function PublicHeader({ user }: { user: HeaderUser }) {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const home = pathname === "/";
  const close = () => setMobile(false);

  return (
    <header className={`ct-header${stuck || !home ? " is-solid" : ""}${mobile ? " is-mobile" : ""}`}>
      <div className="ct-top">
        <div className="ct-wrap">
          <nav aria-label="Utility">
            <Link href="/programmes">Programmes</Link>
            <Link href="/consulting">Consulting</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div>
            {user?.role === "ADMIN" ? <Link href="/admin/dashboard">Admin</Link> : null}
            {user?.role === "STUDENT" ? (
              <>
                <Link href="/consultant">Workspace</Link>
                <Link href="/student/dashboard">Lessons</Link>
              </>
            ) : null}
            {user ? (
              <form action={logoutAction}>
                <button type="submit">Logout</button>
              </form>
            ) : (
              <Link href="/login">Login</Link>
            )}
            <Link className="ct-signup" href="/contact">
              Enquire
            </Link>
          </div>
        </div>
      </div>
      <div className="ct-bar">
        <div className="ct-wrap">
          <Link className="ct-logo" href="/" onClick={close}>
            <img src="/intelliafrica-logo.png" alt="" />
            <span>{site.shortName}</span>
          </Link>
          <button
            className="ct-burger"
            type="button"
            aria-expanded={mobile}
            onClick={() => setMobile((value) => !value)}
          >
            Menu
          </button>
          <nav className="ct-menu" aria-label="Primary">
            <ul>
              <li>
                <Link href="/programmes" onClick={close}>
                  Programmes
                </Link>
                <div className="ct-drop">
                  {programmes.map((programme) => (
                    <Link href={`/programmes/${programme.slug}`} key={programme.slug} onClick={close}>
                      {programme.short}
                      <small>{programme.title}</small>
                    </Link>
                  ))}
                </div>
              </li>
              <li>
                <Link className="ct-nav-stack" href="/programmes/energy" onClick={close}>
                  <span>Energy</span>
                  <small>management</small>
                </Link>
              </li>
              <li>
                <Link className="ct-nav-stack" href="/programmes/buildings" onClick={close}>
                  <span>Building</span>
                  <small>management</small>
                </Link>
              </li>
              <li>
                <Link className="ct-nav-stack" href="/programmes/farms" onClick={close}>
                  <span>Farm</span>
                  <small>management</small>
                </Link>
              </li>
              <li>
                <Link href="/courses" onClick={close}>
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/consulting" onClick={close}>
                  Consulting
                </Link>
              </li>
              <li>
                <Link href="/about" onClick={close}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" onClick={close}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
