import { CourseForm } from "@/components/admin/CourseForm";
import { createCourse } from "@/lib/admin/course-actions";
import { getAdminCourseCategories } from "@/lib/server/admin";
import { site } from "@/lib/data";

export const metadata = {
  title: "Create course",
  description: `${site.name} create course.`,
};

export default async function NewAdminCoursePage() {
  const categories = await getAdminCourseCategories();

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Create course</h1>
          <p>New courses stay unpublished until you choose to publish them.</p>
        </div>
      </div>
      <div className="admin-card">
        <CourseForm
          action={createCourse}
          categories={categories}
          submitLabel="Create course"
          defaults={{
            title: "",
            slug: "",
            shortDescription: "",
            description: "",
            overview: "",
            categoryId: categories[0]?.id ?? "",
            image: "/intelliafrica-logo.png",
            previewVideoUrl: "",
            level: "",
            platform: "",
            durationLabel: "",
            learningOutcomes: [""],
            industryApplications: [""],
            requirements: [""],
            targetAudience: [""],
            published: false,
          }}
        />
      </div>
    </>
  );
}
