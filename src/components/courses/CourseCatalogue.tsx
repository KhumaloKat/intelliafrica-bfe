"use client";

import { useMemo, useState } from "react";
import type { Course } from "@/lib/data";
import { groupCoursesByTier } from "@/lib/course-tiers";
import { CourseGridCard } from "@/components/courses/CourseGridCard";
import { Reveal } from "@/components/ui/Reveal";

const platformFilters = [
  { id: "All", label: "All" },
  { id: "AWS", label: "AWS" },
  { id: "Google Cloud", label: "Google Cloud" },
  { id: "Azure", label: "MS Azure" },
  { id: "FinOps", label: "FinOps" },
  { id: "Alibaba Cloud", label: "Alibaba Cloud" },
] as const;

type PlatformFilter = (typeof platformFilters)[number]["id"];

function matchesPlatform(course: Course, filter: PlatformFilter) {
  if (filter === "All") return true;
  const platform = course.platform.toLowerCase();
  if (filter === "AWS") return platform.includes("aws") || platform.includes("amazon");
  if (filter === "Google Cloud") return platform.includes("google");
  if (filter === "Azure") return platform.includes("azure");
  if (filter === "FinOps") return platform.includes("finops");
  return platform.includes("alibaba");
}

type CourseCatalogueProps = {
  courses: Course[];
  initialQuery?: string;
  initialCategory?: string;
};

export function CourseCatalogue({
  courses,
  initialQuery = "",
  initialCategory = "",
}: CourseCatalogueProps) {
  const initialFilter = platformFilters.some((item) => item.id === initialCategory || item.label === initialCategory)
    ? platformFilters.find((item) => item.id === initialCategory || item.label === initialCategory)!.id
    : "All";
  const [query, setQuery] = useState(initialQuery);
  const [platform, setPlatform] = useState<PlatformFilter>(initialFilter);

  const visibleCourses = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return courses.filter((course) => {
      if (!matchesPlatform(course, platform)) {
        return false;
      }
      if (!needle) {
        return true;
      }
      const haystack = [
        course.title,
        course.shortDescription,
        course.category,
        course.platform,
        course.level,
        ...course.industryApplications,
        ...course.learningOutcomes,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [platform, courses, query]);

  return (
    <>
      <div className="col-lg-12">
        <div className="cloud-catalogue-tools">
          <label className="cloud-search">
            <span className="visually-hidden">Search courses</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search courses, topics, or platforms"
              aria-label="Search courses"
            />
          </label>
          <div className="filters" role="tablist" aria-label="Filter courses by platform">
            <ul>
              {platformFilters.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={platform === item.id ? "active" : undefined}
                    onClick={() => setPlatform(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="col-lg-12">
        <p className="cloud-result-count">
          {visibleCourses.length}{" "}
          {visibleCourses.length === 1 ? "course" : "courses"}
        </p>
        {visibleCourses.length === 0 ? (
          <p className="cloud-empty">No courses match that search. Try All, AWS, Google Cloud, or MS Azure.</p>
        ) : (
          <div className="row grid">
            {groupCoursesByTier(visibleCourses).flatMap((group) => group.courses).map((course, index) => (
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
