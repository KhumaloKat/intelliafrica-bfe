import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { profile } from "@/lib/profile";

export function MarketingPage({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="ct-page-hero">
        <div className="ct-wrap">
          <p className="ct-kicker">{kicker}</p>
          <h1>{title}</h1>
          <p className="ct-lead">{lede}</p>
        </div>
      </section>
      {children}
      <section className="ct-section ct-band">
        <div className="ct-wrap">
          <p className="ct-note">{profile.disclaimer}</p>
          <div className="ct-hero-actions">
            <Link className="ct-btn" href="/contact">Start a conversation</Link>
            <Link className="ct-btn ct-btn-ghost" href="/courses">Browse courses</Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export function PointGrid({
  items,
}: {
  items: { title: string; text: string; href?: string }[];
}) {
  return (
    <div className="ct-features">
      {items.map((item) => (
        <article key={item.title}>
          <h3>{item.href ? <Link href={item.href}>{item.title}</Link> : item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}
