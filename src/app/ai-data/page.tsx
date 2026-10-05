import type { Metadata } from "next";
import Link from "next/link";
import { GroupGrid } from "@/components/marketing/OfferingView";
import { MarketingPage, PointGrid } from "@/components/marketing/MarketingPage";
import { aiPractice } from "@/lib/profile";

export const metadata: Metadata = {
  title: "AI and data",
  description:
    "Applied AI and data-platform work from IntelliAfrica Cloud & AI, scoped to the use case and the data that exists.",
};

export default function AiDataPage() {
  return (
    <MarketingPage kicker="AI and data" title={aiPractice.title} lede={aiPractice.lede}>
      <section className="ct-section">
        <div className="ct-wrap">
          <GroupGrid groups={aiPractice.groups} />
          <div className="ct-hero-actions">
            <Link className="ct-btn ct-btn-ghost" href="/services/datacloud">Data platforms</Link>
            <Link className="ct-btn ct-btn-ghost" href="/learning-paths#ai-engineer">AI career path</Link>
            <Link className="ct-btn ct-btn-ghost" href="/learning-paths#data-engineer">Data career path</Link>
          </div>
        </div>
      </section>
      <section className="ct-section ct-band">
        <div className="ct-wrap">
          <h2>Solution themes</h2>
          <p className="ct-lead">
            These are problems an organisation can ask us to scope. They are not packaged
            products with published accuracy or savings claims.
          </p>
          <PointGrid items={aiPractice.themes} />
        </div>
      </section>
    </MarketingPage>
  );
}
