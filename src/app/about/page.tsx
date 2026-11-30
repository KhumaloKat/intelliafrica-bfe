import { AboutSection } from "@/components/about/AboutSection";
import { site } from "@/lib/data";

export const metadata = {
  title: "About",
  description: `About ${site.name}.`,
};

export default function AboutPage() {
  return <AboutSection />;
}
