import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { LessonContent } from "@/components/student/LessonContent";
import { LessonMaterials } from "@/components/student/LessonMaterials";
import { LessonPdfSlides } from "@/components/student/LessonPdfSlides";
import { LessonSidebar } from "@/components/student/LessonSidebar";
import { LessonVideo } from "@/components/student/LessonVideo";
import { MarkLessonCompleteButton } from "@/components/student/MarkLessonCompleteButton";
import { requireStudent } from "@/lib/auth/guards";
import { site } from "@/lib/data";
import {
  getEnrolledLesson,
  recordLessonAccess,
} from "@/lib/server/lessons";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lessonId: string }>;
}) {
  const session = await requireStudent();
  const { slug, lessonId } = await params;
  const view = await getEnrolledLesson(session.user.id, slug, lessonId);
  return {
    title: view?.lesson.title ?? "Lesson",
    description: `${site.name} lesson.`,
  };
}

export default async function StudentLessonPage({
  params,
}: {
  params: Promise<{ slug: string; lessonId: string }>;
}) {
  const session = await requireStudent();
  const { slug, lessonId } = await params;
  const view = await getEnrolledLesson(session.user.id, slug, lessonId);

  if (!view) {
    notFound();
  }

  await recordLessonAccess(session.user.id, view.lesson.id);

  const previousHref = view.previousLessonId
    ? `/student/courses/${view.course.slug}/lessons/${view.previousLessonId}`
    : null;
  const nextHref = view.nextLessonId
    ? `/student/courses/${view.course.slug}/lessons/${view.nextLessonId}`
    : null;

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>
                <Link href={`/student/courses/${view.course.slug}`}>
                  {view.course.title}
                </Link>
              </h6>
              <h2>{view.lesson.title}</h2>
              <p className="page-heading-intro">{view.module.title}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="meetings-page lms-lesson-page">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <article className="account-panel lms-lesson-panel">
                <p className="lms-lesson-kicker">{view.module.title}</p>
                <h3>{view.lesson.title}</h3>
                {view.lesson.mediaType === "PDF_SLIDES" ? (
                  <LessonPdfSlides
                    pdfUrl={view.lesson.pdfUrl}
                    pageCount={view.lesson.pdfPageCount}
                  />
                ) : view.lesson.videoUrl ? (
                  <LessonVideo videoUrl={view.lesson.videoUrl} />
                ) : null}
                <LessonContent
                  description={view.lesson.description}
                  content={view.lesson.content}
                  hasMedia={Boolean(
                    view.lesson.mediaType === "PDF_SLIDES"
                      ? view.lesson.pdfUrl
                      : view.lesson.videoUrl,
                  )}
                />
                <LessonMaterials materials={view.lesson.materials} />
                <div className="lms-lesson-actions">
                  <div className="lms-lesson-actions-slot">
                    {previousHref ? (
                      <div className="main-button-red">
                        <Link href={previousHref}>Previous Lesson</Link>
                      </div>
                    ) : null}
                  </div>
                  <div className="lms-lesson-actions-slot lms-lesson-actions-center">
                    <MarkLessonCompleteButton
                      lessonId={view.lesson.id}
                      completed={view.lesson.completed}
                    />
                  </div>
                  <div className="lms-lesson-actions-slot lms-lesson-actions-next">
                    {nextHref ? (
                      <div className="main-button-red">
                        <Link href={nextHref}>Next Lesson</Link>
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            </div>
            <div className="col-lg-4">
              <aside className="account-panel lms-sidebar-panel">
                <LessonSidebar
                  courseTitle={view.course.title}
                  courseSlug={view.course.slug}
                  modules={view.modules}
                  currentLessonId={view.lesson.id}
                />
              </aside>
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
