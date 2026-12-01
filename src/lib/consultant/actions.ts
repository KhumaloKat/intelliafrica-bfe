"use server";

import { redirect } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { canAccessDomain } from "@/lib/consultant/access";
import { parseDomain } from "@/lib/consultant/domains";
import { createClientSchema, createProjectSchema } from "@/lib/consultant/schemas";
import { prisma } from "@/lib/db";

export async function createClientAction(formData: FormData) {
  const session = await requireStudent();
  const parsed = createClientSchema.safeParse({
    domain: formData.get("domain"),
    name: formData.get("name"),
    organization: formData.get("organization"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    address: formData.get("address"),
    notes: formData.get("notes"),
  });
  if (!parsed.success) {
    redirect(
      `/consultant/${String(formData.get("domain") ?? "energy")}/clients/new?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "Check the form.")}`,
    );
  }

  const domain = parsed.data.domain;
  await prisma.client.create({
    data: {
      ownerId: session.user.id,
      name: parsed.data.name,
      organization: parsed.data.organization || null,
      email: parsed.data.email || null,
      phone: parsed.data.phone || null,
      address: parsed.data.address || null,
      notes: parsed.data.notes || null,
    },
  });

  redirect(`/consultant/${domain}/clients`);
}

export async function createProjectAction(formData: FormData) {
  const session = await requireStudent();
  const parsed = createProjectSchema.safeParse({
    domain: formData.get("domain"),
    clientId: formData.get("clientId"),
    title: formData.get("title"),
    siteName: formData.get("siteName"),
    location: formData.get("location"),
  });
  const domainValue = String(formData.get("domain") ?? "energy");
  if (!parsed.success) {
    redirect(
      `/consultant/${domainValue}/projects/new?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "Check the form.")}`,
    );
  }

  const domain = parseDomain(parsed.data.domain);
  if (!domain) {
    redirect("/consultant/energy");
  }

  const allowed = await canAccessDomain(session.user.id, domain);
  if (!allowed) {
    redirect(`/consultant/${domain}?error=enrol`);
  }

  const programme = await prisma.programme.findUnique({
    where: { slug: domain },
    include: { stages: { orderBy: { sortOrder: "asc" } } },
  });
  if (!programme || programme.stages.length === 0) {
    redirect(`/consultant/${domain}/projects/new?error=${encodeURIComponent("Programme stages are missing.")}`);
  }

  const client = await prisma.client.findFirst({
    where: { id: parsed.data.clientId, ownerId: session.user.id },
    select: { id: true },
  });
  if (!client) {
    redirect(`/consultant/${domain}/projects/new?error=${encodeURIComponent("Choose one of your clients.")}`);
  }

  const firstStage = programme.stages[0];
  const project = await prisma.project.create({
    data: {
      ownerId: session.user.id,
      clientId: client.id,
      programmeId: programme.id,
      currentStageId: firstStage.id,
      title: parsed.data.title,
      siteName: parsed.data.siteName || null,
      location: parsed.data.location || null,
      status: "ACTIVE",
      stages: {
        create: programme.stages.map((stage, index) => ({
          programmeStageId: stage.id,
          status: index === 0 ? "IN_PROGRESS" : "NOT_STARTED",
          startedAt: index === 0 ? new Date() : null,
          checklist: {
            create: stage.defaultChecklist.map((label, sortOrder) => ({
              label,
              sortOrder: sortOrder + 1,
            })),
          },
        })),
      },
    },
    select: { id: true },
  });

  redirect(`/consultant/${domain}/projects/${project.id}`);
}
