"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logoutAction } from "@/lib/auth/actions";
import { site } from "@/lib/data";
import type { HeaderUser } from "@/components/layout/Header";

type Item = { label: string; href: string; note?: string };

const consulting: Item[] = [
  { label: "Cloud consulting", href: "/#consulting", note: "How an engagement starts" },
  { label: "Cloud360", href: "/services/cloud360", note: "Strategy and assessment" },
  { label: "Migration", href: "/services/cloudmove", note: "Move workloads to the cloud" },
  { label: "Managed cloud", href: "/services/cloudcare", note: "Operate what you already run" },
  { label: "Security", href: "/cybersecurity", note: "Identity and operations" },
  { label: "FinOps", href: "/services/cloudcost360", note: "Cost visibility" },
];

const training: Item[] = [
  { label: "All courses", href: "/courses", note: "The published catalogue" },
  { label: "AWS courses", href: "/platforms/aws", note: "Amazon Web Services" },
  { label: "Azure courses", href: "/platforms/azure", note: "Microsoft Azure" },
  { label: "Google Cloud courses", href: "/platforms/google-cloud", note: "Google Cloud" },
  { label: "FinOps courses", href: "/platforms/finops", note: "Cost practice and study targets" },
  { label: "Alibaba Cloud courses", href: "/platforms/alibaba-cloud", note: "Academy study targets" },
  { label: "Corporate training", href: "/#corporate", note: "Ask about a cohort" },
  { label: "Career path", href: "/learning-paths", note: "Skills in sequence" },
];

const platforms: Item[] = [
  { label: "All platforms", href: "/platforms", note: "How the courses are grouped" },
  { label: "AWS", href: "/platforms/aws", note: "Amazon Web Services" },
  { label: "Microsoft Azure", href: "/platforms/azure", note: "Azure courses" },
  { label: "Google Cloud", href: "/platforms/google-cloud", note: "Google Cloud courses" },
  { label: "FinOps", href: "/platforms/finops", note: "Cost practice and study targets" },
  { label: "Alibaba Cloud", href: "/platforms/alibaba-cloud", note: "Academy study targets" },
];

function Menu({
  label,
  href,
  items,
  open,
  setOpen,
}: {
  label: string;
  href: string;
  items: Item[];
  open: string | null;
  setOpen: (value: string | null) => void;
}) {
  const active = open === label;
  return (
    <li
      className={active ? "is-open" : undefined}
      onMouseEnter={() => {
        if (window.innerWidth >= 992) setOpen(label);
      }}
      onMouseLeave={() => {
        if (window.innerWidth >= 992) setOpen(null);
      }}
    >
      <Link
        href={href}
        aria-expanded={active}
        onClick={(event) => {
          if (window.innerWidth < 992) {
            event.preventDefault();
            setOpen(active ? null : label);
          }
        }}
      >
        {label}
        <span aria-hidden="true">▾</span>
      </Link>
      <div className="ct-drop">
        {items.map((item) => (
          <Link key={item.href + item.label} href={item.href} onClick={() => setOpen(null)}>
            <strong>{item.label}</strong>
            {item.note ? <small>{item.note}</small> : null}
          </Link>
        ))}
      </div>
    </li>
  );
}

export function PublicHeader({ user }: { user: HeaderUser }) {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const home = pathname === "/";

  return (
    <header className={`ct-header${stuck || !home ? " is-solid" : ""}${mobile ? " is-mobile" : ""}`}>
      <div className="ct-top">
        <div className="ct-wrap">
          <nav aria-label="Utility">
            <Link href="/courses">Courses</Link>
            <Link href="/learning-paths">Career path</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div>
            {user?.role === "ADMIN" ? <Link href="/admin/dashboard">Admin</Link> : null}
            {user?.role === "STUDENT" ? <Link href="/student/dashboard">Dashboard</Link> : null}
            {user ? (
              <form action={logoutAction}>
                <button type="submit">Logout</button>
              </form>
            ) : (
              <Link href="/login">Login</Link>
            )}
            <Link className="ct-signup" href="/contact">Start now</Link>
          </div>
        </div>
      </div>
      <div className="ct-bar">
        <div className="ct-wrap">
          <Link className="ct-logo" href="/" onClick={() => setMobile(false)}>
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
              <Menu label="Consulting" href="/#consulting" items={consulting} open={open} setOpen={setOpen} />
              <Menu label="Certificate training" href="/learning-paths" items={training} open={open} setOpen={setOpen} />
              <Menu label="Platforms" href="/platforms" items={platforms} open={open} setOpen={setOpen} />
              <li>
                <Link href="/about">About</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
