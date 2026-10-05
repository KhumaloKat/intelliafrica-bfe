import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketingPage } from "@/components/marketing/MarketingPage";
import { getIndustry, industries } from "@/lib/profile";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return { title: "Industry" };
  return { title: industry.title, description: industry.challenge };
}

export default async function IndustryPage({ params }: RouteProps) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  return (
    <MarketingPage kicker="Industry" title={industry.title} lede={industry.challenge}>
      <section className="ct-section">
        <div className="ct-wrap">
          <h2>Work we can scope</h2>
          <ul className="ct-list">
            {industry.solutions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="ct-lead">
            The platform is AWS, Microsoft Azure, or Google Cloud, chosen in the engagement.
            Training for the people who will run the result can sit in the same conversation.
          </p>
          <div className="ct-hero-actions">
            <Link className="ct-btn ct-btn-ghost" href="/services">Cloud services</Link>
            <Link className="ct-btn ct-btn-ghost" href="/academy">Training</Link>
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
