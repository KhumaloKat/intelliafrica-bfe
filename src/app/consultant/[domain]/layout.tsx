import { notFound } from "next/navigation";
import { ConsultantChrome } from "@/components/consultant/ConsultantChrome";
import { requireStudent } from "@/lib/auth/guards";
import { parseDomain } from "@/lib/consultant/domains";

export default async function ConsultantDomainLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ domain: string }>;
}) {
  const session = await requireStudent();
  const { domain: domainParam } = await params;
  const domain = parseDomain(domainParam);
  if (!domain) {
    notFound();
  }

  return (
    <>
      <ConsultantChrome domain={domain} name={session.user.name ?? "Consultant"} />
      {children}
    </>
  );
}
