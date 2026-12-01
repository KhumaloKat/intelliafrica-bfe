"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ConsultantDomain } from "@/lib/consultant/domains";

type RailStage = {
  slug: string;
  number: string;
  title: string;
};

type ProjectRailProps = {
  domain: ConsultantDomain;
  projectId: string;
  projectTitle: string;
  stages: RailStage[];
};

export function ProjectRail({
  domain,
  projectId,
  projectTitle,
  stages,
}: ProjectRailProps) {
  const pathname = usePathname();
  const base = `/consultant/${domain}/projects/${projectId}`;

  return (
    <aside className="cw-rail">
      <Link href={base} className={pathname === base ? "is-on" : undefined}>
        Overview
      </Link>
      <strong>{projectTitle}</strong>
      {stages.map((stage) => {
        const href = `${base}/stages/${stage.slug}`;
        return (
          <Link key={stage.slug} href={href} className={pathname === href ? "is-on" : undefined}>
            {stage.number} {stage.title}
          </Link>
        );
      })}
    </aside>
  );
}
