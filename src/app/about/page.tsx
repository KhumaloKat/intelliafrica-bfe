import { AboutSection } from "@/components/about/AboutSection";
import { site } from "@/lib/data";

export const metadata = {
  title: "About",
  description: `About ${site.name}, a cloud, AI, and digital-skills transformation partner.`,
};

export default function AboutPage() {
  return <AboutSection />;
}
