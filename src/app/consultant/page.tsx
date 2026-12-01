import { redirect } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { listAccessibleDomains } from "@/lib/consultant/access";

export default async function ConsultantIndexPage() {
  const session = await requireStudent();
  const domains = await listAccessibleDomains(session.user.id);
  if (domains.has("energy")) redirect("/consultant/energy");
  if (domains.has("buildings")) redirect("/consultant/buildings");
  if (domains.has("farms")) redirect("/consultant/farms");
  redirect("/consultant/energy");
}
