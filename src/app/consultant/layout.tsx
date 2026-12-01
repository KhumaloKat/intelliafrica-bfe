import { requireStudent } from "@/lib/auth/guards";
import "@/styles/consultant.css";

export const dynamic = "force-dynamic";

export default async function ConsultantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireStudent();
  return <div className="cw">{children}</div>;
}
