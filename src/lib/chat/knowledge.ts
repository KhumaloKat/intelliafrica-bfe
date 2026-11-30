import { contactInfo, programmes, site } from "@/lib/data";

export const companyKnowledge = [
  `${site.name} is a South African training academy based at ${contactInfo.address}.`,
  `Phone ${contactInfo.phone}. Email ${contactInfo.email}. Website ${contactInfo.website}.`,
  "Programmes: energy management systems, building management systems, and farm management systems.",
  ...programmes.map(
    (programme) =>
      `${programme.title} (${programme.code}): ${programme.summary} Page /programmes/${programme.slug}.`,
  ),
  "The catalogue has 63 modules, 21 in each programme. Visitors request a cohort from a programme page or a single module from /courses.",
  "Useful pages: /programmes, /courses, /about, /contact, /team.",
].join("\n");

export function localCompanyReply(question: string) {
  const text = question.toLowerCase();
  const contact = `You can reach IntelliAfrica at ${contactInfo.phone} or ${contactInfo.email}, at ${contactInfo.address}. The contact form is at /contact.`;

  if (/price|fee|cost|how much|quote|rands|zar/.test(text)) {
    return "Fees and course durations are confirmed when a class is scheduled. " + contact;
  }
  if (/phone|email|address|where|contact|midrand|call/.test(text)) {
    return contact;
  }
  if (/energy|ems|solar|meter|audit/.test(text)) {
    return "The energy programme covers audit, baseline, solution design, and recommendations. Open /programmes/energy. " + contact;
  }
  if (/building|bms|mep|hvac/.test(text)) {
    return "The buildings programme covers survey, MEP and BMS design, controls, and handover. Open /programmes/buildings. " + contact;
  }
  if (/farm|fms|precision|agriculture/.test(text)) {
    return "The farms programme covers brief, production assessment, precision design, and roadmap. Open /programmes/farms. " + contact;
  }
  if (/course|train|learn|catalogue|programme|program/.test(text)) {
    return "The academy teaches energy, buildings, and farms. Open /programmes, or use /contact to enquire. " + contact;
  }
  return `${site.name} trains people in building, farm, and energy management systems. Ask about a programme or contact details. ${contact}`;
}
