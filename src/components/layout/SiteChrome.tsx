"use client";

import { usePathname } from "next/navigation";
import { CompanyChat } from "@/components/chat/CompanyChat";
import { Header, type HeaderUser } from "@/components/layout/Header";
import { ThemeSync } from "@/components/layout/ThemeSync";

export function SiteChrome({
  user,
  children,
}: {
  user: HeaderUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const studentLms = user?.role === "STUDENT" && pathname.startsWith("/student");

  if (isAdmin) {
    return (<><ThemeSync />{children}</>);
  }

  return (
    <>
      <ThemeSync />
      <div className={pathname === "/" && !studentLms ? "ct-site is-home" : studentLms ? undefined : "ct-site"}>
        <Header user={user} />
        {children}
        {studentLms ? null : <CompanyChat />}
      </div>
    </>
  );
}
