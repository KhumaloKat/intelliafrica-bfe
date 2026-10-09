import { contactInfo, site } from "@/lib/data";
import { learningPaths } from "@/lib/learning-paths";
import { aiPractice, industries, offerings, profile, securityPractice } from "@/lib/profile";

export const companyKnowledge = [
  `${site.name} is a South African cloud, AI, and training company based at ${contactInfo.address}.`,
  `Phone ${contactInfo.phone}. Email ${contactInfo.email}.`,
  profile.overview,
  profile.disclaimer,
  "Services, each scoped and priced only when an engagement is agreed:",
  ...offerings.map((item) => `${item.title} (${item.kicker}): ${item.summary} ${item.lede}`),
  `${aiPractice.title}: ${aiPractice.lede}`,
  `${securityPractice.title}: ${securityPractice.lede}`,
  `Career paths on /learning-paths: ${learningPaths.map((path) => path.title).join(", ")}.`,
  "Courses are listed at /courses and grouped by AWS, Microsoft Azure, Google Cloud, FinOps, and Alibaba Cloud at /platforms. Study routes on those pages are learning sequences. Completing a course does not award an AWS, Microsoft, Google, FinOps Foundation, or Alibaba Cloud certification, skill badge, or accredited qualification.",
  "Corporate cohorts can be requested from the contact form. Duration and fees stay blank until a class is scheduled.",
  `Industries the site describes: ${industries.map((item) => item.title).join(", ")}. These are areas of work, not published client case studies.`,
  "Useful pages: /contact, /courses, /learning-paths, /services, /academy, /platforms, /about.",
].join("\n");

export function localCompanyReply(question: string) {
  const text = question.toLowerCase();
  const contact = `You can reach IntelliAfrica at ${contactInfo.phone} or ${contactInfo.email}, at ${contactInfo.address}. The contact form is at /contact.`;

  if (/price|fee|cost|how much|quote|rands|zar/.test(text)) {
    return "Fees and course durations are not published on the site. They are confirmed when a class is scheduled or a consulting engagement is agreed. " + contact;
  }
  if (/partner|certif|accredit|badge|exam/.test(text)) {
    return "AWS, Microsoft Azure, Google Cloud, FinOps, and Alibaba Cloud are the technologies and practices in the courses. IntelliAfrica does not claim an official partnership, and completing a course does not award a vendor, FinOps Foundation, or Alibaba Cloud certification, skill badge, or accredited qualification. Career paths at /learning-paths show a study order only.";
  }
  if (/phone|email|address|where|contact|midrand|call/.test(text)) {
    return contact;
  }
  if (/career|path|role/.test(text)) {
    return `Career paths on the site are ${learningPaths.map((path) => path.title).join(", ")}. Open /learning-paths to see the course order. Completing a path does not award a vendor certification.`;
  }
  if (/course|train|learn|aws|azure|google|catalogue/.test(text)) {
    return "The catalogue is at /courses, with AWS, Microsoft Azure, Google Cloud, FinOps, and Alibaba Cloud grouped at /platforms. Certificate training in the menu leads to those courses, and Career path opens /learning-paths. Completing a course does not award a vendor, FinOps, or Alibaba Cloud certification. " + contact;
  }
  if (/cloud360|cloudmove|cloudcare|finops|security|consult|migrat|service/.test(text)) {
    return `Consulting conversations cover ${offerings.map((item) => item.title).join(", ")}, plus ${aiPractice.title} and ${securityPractice.title}. Scope, fees, and timing are agreed per engagement. ${contact}`;
  }
  return `${site.name} teaches and consults on AWS, Microsoft Azure, and Google Cloud, including migration, security, data, AI, and FinOps. Those names describe the technology, not an official partnership. Ask about courses, a career path, consulting, or contact details. ${contact}`;
}
