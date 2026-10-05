import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage, PointGrid } from "@/components/marketing/MarketingPage";
import { offerings } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Cloud services",
  description:
    "Cloud advisory, migration, managed operations, FinOps, and data platforms from IntelliAfrica Cloud & AI.",
};

export default function ServicesPage() {
  return (
    <MarketingPage
      kicker="Cloud services"
      title="Consult, build, operate, and optimise"
      lede="One relationship can cover an assessment, a migration, security, managed operations, cost, and the training the team needs afterwards. Each piece is scoped. Nothing here is a fixed public price."
    >
      <section className="ct-section">
        <div className="ct-wrap">
          <PointGrid
            items={offerings.map((item) => ({
              title: item.title,
              text: item.summary,
              href: `/services/${item.slug}`,
            }))}
          />
          <div className="ct-hero-actions">
            <Link className="ct-btn ct-btn-ghost" href="/platforms">AWS, Azure, and Google Cloud courses</Link>
            <Link className="ct-btn ct-btn-ghost" href="/cybersecurity">Security</Link>
            <Link className="ct-btn ct-btn-ghost" href="/ai-data">AI and data</Link>
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
