import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/marketing/MarketingPage";
import { careerStarts } from "@/lib/profile";

const stages = [
  { title: "Student or graduate", text: "Start with foundations, then a role path." },
  { title: "IT professional", text: "Pick the platform and the role you want next." },
  { title: "Engineer or developer", text: "Go to architecture, DevOps, data, or AI." },
  { title: "Manager", text: "Use a short executive briefing, then a team cohort." },
  { title: "Career changer", text: "Cloud computing fundamentals is the first published course." },
];

export const metadata: Metadata = {
  title: "For professionals",
  description:
    "Career paths through IntelliAfrica cloud, AI, data, security, and FinOps courses.",
};

export default function ProfessionalsPage() {
  return (
    <MarketingPage
      kicker="For professionals"
      title="Where do you want to go?"
      lede="Choose a role. The path shows the skills and the published courses. It is a study route, not a job offer or a professional licence."
    >
      <section className="ct-section">
        <div className="ct-wrap">
          <h2>Where you are now</h2>
          <div className="ct-features">
            {stages.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="ct-section ct-band">
        <div className="ct-wrap">
          <h2>Choose a path</h2>
          <div className="ct-chip-row">
            {careerStarts.map((item) => (
              <Link key={item.href} href={item.href}>{item.title}</Link>
            ))}
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
