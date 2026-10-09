import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/marketing/MarketingPage";

const topics = [
  { title: "Cloud fundamentals", href: "/courses/cloud-computing-fundamentals" },
  { title: "AWS", href: "/platforms/aws" },
  { title: "Microsoft Azure", href: "/platforms/azure" },
  { title: "Google Cloud", href: "/platforms/google-cloud" },
  { title: "FinOps courses", href: "/platforms/finops" },
  { title: "Alibaba Cloud courses", href: "/platforms/alibaba-cloud" },
  { title: "AI", href: "/ai-data" },
  { title: "Cybersecurity", href: "/cybersecurity" },
  { title: "Data", href: "/services/datacloud" },
  { title: "DevOps", href: "/learning-paths#devops-engineer" },
  { title: "FinOps", href: "/services/cloudcost360" },
  { title: "Careers", href: "/professionals" },
  { title: "Industries", href: "/industries" },
];

export const metadata: Metadata = {
  title: "Insights",
  description:
    "A knowledge route through IntelliAfrica courses, platforms, and service explanations. Case studies are published only when a customer agrees and the result was measured.",
};

export default function InsightsPage() {
  return (
    <MarketingPage
      kicker="Insights"
      title="Cloud knowledge centre"
      lede="Use the published courses and the service pages as the knowledge centre. Case studies are added when a customer agrees and the outcome was actually measured. This page does not invent results, and it does not offer downloadable reports that do not exist yet."
    >
      <section className="ct-section">
        <div className="ct-wrap">
          <div className="ct-chip-row">
            {topics.map((item) => (
              <Link key={item.href} href={item.href}>{item.title}</Link>
            ))}
          </div>
          <p className="ct-lead">
            If you want a written briefing for your organisation, ask through the contact form.
            We will say what we can prepare, rather than sending a generic checklist with someone else&apos;s numbers.
          </p>
        </div>
      </section>
    </MarketingPage>
  );
}
