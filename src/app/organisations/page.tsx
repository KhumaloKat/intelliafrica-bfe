import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/marketing/MarketingPage";

const outcomes = [
  { title: "Move to the cloud", href: "/services/cloudmove", text: "CloudMove" },
  { title: "See the cost", href: "/services/cloudcost360", text: "CloudCost360" },
  { title: "Secure the environment", href: "/cybersecurity", text: "CloudShield" },
  { title: "Modernise applications", href: "/services/cloudmove", text: "Patterns inside CloudMove" },
  { title: "Use AI", href: "/ai-data", text: "CloudAI" },
  { title: "Hand over operations", href: "/services/cloudcare", text: "CloudCare" },
  { title: "Train the staff", href: "/academy#talent", text: "Corporate cohorts and workplace learning" },
  { title: "Meet cloud talent", href: "/academy#talent", text: "CloudTalent" },
];

export const metadata: Metadata = {
  title: "For organisations",
  description:
    "Cloud assessment, migration, security, operations, AI, FinOps, and staff training for organisations.",
};

export default function OrganisationsPage() {
  return (
    <MarketingPage
      kicker="For organisations"
      title="What do you want to achieve?"
      lede="Start from the outcome. Assessment, architecture, migration, security, operations, cost, staff training, and talent can be one relationship. Each part is still scoped and priced in a proposal."
    >
      <section className="ct-section">
        <div className="ct-wrap ct-tech">
          {outcomes.map((item) => (
            <Link className="ct-card" href={item.href} key={item.title}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span>Open</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </MarketingPage>
  );
}
