import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/marketing/MarketingPage";
import { industries } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Cloud, data, and training conversations for government, education, utilities, energy, mining, agriculture, healthcare, finance, and smaller organisations.",
};

export default function IndustriesPage() {
  return (
    <MarketingPage
      kicker="Industries"
      title="Cloud for the work African organisations actually do"
      lede="The same platforms show up differently in a municipality, a mine, a campus, and a bank. Each page names the pressure and the kind of work we can scope. It does not claim a completed project or a measured result."
    >
      <section className="ct-section">
        <div className="ct-wrap ct-tech">
          {industries.map((item) => (
            <Link className="ct-card" href={`/industries/${item.slug}`} key={item.slug}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.challenge}</p>
                <span>See the themes</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </MarketingPage>
  );
}
