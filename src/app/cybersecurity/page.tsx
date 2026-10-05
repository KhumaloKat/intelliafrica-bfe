import type { Metadata } from "next";
import Link from "next/link";
import { GroupGrid } from "@/components/marketing/OfferingView";
import { MarketingPage } from "@/components/marketing/MarketingPage";
import { securityPractice } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Cybersecurity",
  description:
    "Cloud security, identity, detection, and recovery conversations from IntelliAfrica Cloud & AI.",
};

export default function CybersecurityPage() {
  return (
    <MarketingPage kicker="Cybersecurity" title={securityPractice.title} lede={securityPractice.lede}>
      <section className="ct-section">
        <div className="ct-wrap">
          <GroupGrid groups={securityPractice.groups} />
          <div className="ct-hero-actions">
            <Link className="ct-btn ct-btn-ghost" href="/learning-paths#cloud-security-engineer">
              Security career path
            </Link>
            <Link className="ct-btn ct-btn-ghost" href="/courses/cloud-security-fundamentals">
              Security courses
            </Link>
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
