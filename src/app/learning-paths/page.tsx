import { Footer } from "@/components/layout/Footer";
import { PathExplorer } from "@/components/learning/PathExplorer";
import { site } from "@/lib/data";
import { getPublishedLearningPaths } from "@/lib/server/learning-paths";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Certificate training",
  description: `Study routes on ${site.name} for cloud, data, AI, security, and FinOps roles.`,
};

export default async function LearningPathsPage() {
  const paths = await getPublishedLearningPaths();

  return (
    <PathExplorer paths={paths}>
      <Footer />
    </PathExplorer>
  );
}
