"use client";

import { useMemo, useState } from "react";
import type { Course } from "@/lib/data";
import { CourseGridCard } from "@/components/courses/CourseGridCard";
import { Reveal } from "@/components/ui/Reveal";

type CourseCatalogueProps = {
  courses: Course[];
  initialQuery?: string;
};

export function CourseCatalogue({
  courses,
  initialQuery = "",
}: CourseCatalogueProps) {
  const [query, setQuery] = useState(initialQuery);

  const visibleCourses = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) {
      return courses;
    }
    return courses.filter((course) => {
      const haystack = [
        course.title,
        course.shortDescription,
        course.category,
        course.level,
        ...course.learningOutcomes,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [courses, query]);

  return (
    <>
      <div className="col-lg-12">
        <div className="cloud-catalogue-tools">
          <label className="cloud-search">
            <span className="visually-hidden">Search courses</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search courses"
              aria-label="Search courses"
            />
          </label>
        </div>
      </div>
      <div className="col-lg-12">
        <p className="cloud-result-count">
          {visibleCourses.length}{" "}
          {visibleCourses.length === 1 ? "course" : "courses"}
        </p>
        {visibleCourses.length === 0 ? (
          <p className="cloud-empty">
            No courses are published yet. Use the contact form to enquire about
            building, farm, or energy training.
          </p>
        ) : (
          <div className="row grid">
            {visibleCourses.map((course, index) => (
              <div className="col-lg-4 templatemo-item-col" key={course.slug}>
                <Reveal delay={Math.min(index, 8) * 40}>
                  <div className="course-numbered">
                    <span className="course-number">{index + 1}</span>
                    <CourseGridCard course={course} />
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
