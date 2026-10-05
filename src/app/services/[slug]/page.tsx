import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfferingView } from "@/components/marketing/OfferingView";
import { getOffering, offerings } from "@/lib/profile";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return offerings.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const offering = getOffering(slug);
  if (!offering) return { title: "Cloud service" };
  return { title: offering.title, description: offering.summary };
}

export default async function ServicePage({ params }: RouteProps) {
  const { slug } = await params;
  const offering = getOffering(slug);
  if (!offering) notFound();
  return <OfferingView offering={offering} />;
}
