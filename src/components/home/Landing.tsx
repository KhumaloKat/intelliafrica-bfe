"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Course } from "@/lib/courses";
import { learningPaths } from "@/lib/learning-paths";

const heroSlides = [
  {
    title: "Cloud services and ",
    accent: "certification training",
    rest: " for African organisations",
    copy: "IntelliAfrica Cloud & AI teaches cloud platforms, migration, security, data, AI, and FinOps, and talks with organisations about how those skills fit their environment. AWS, Microsoft Azure, and Google Cloud are technologies in the courses, not a claim of official partnership.",
    image: "/images/areas/hero-cloud-services.jpg",
    primary: { href: "/contact", label: "Start now" },
    secondary: { href: "/courses", label: "Explore courses" },
  },
  {
    title: "Cloud computing training for ",
    accent: "students and professionals",
    rest: "",
    copy: "The catalogue runs from foundations through advanced topics. A career path shows the skills in order. Completing a course does not award an AWS, Microsoft, or Google certification.",
    image: "/images/areas/hero-professionals.jpg",
    primary: { href: "/learning-paths", label: "See career path" },
    secondary: { href: "/courses", label: "Browse courses" },
  },
  {
    title: "Cloud consulting ",
    accent: "services",
    rest: " for organisations",
    copy: "A consulting conversation covers readiness, a target shape for the environment, migration order, security, and what the team still needs to learn. Scope, fees, and timing are confirmed when an engagement is agreed.",
    image: "/images/areas/hero-consulting.jpg",
    primary: { href: "/#consulting", label: "See consulting" },
    secondary: { href: "/contact", label: "Start now" },
  },
  {
    title: "Training services for ",
    accent: "corporate teams",
    rest: "",
    copy: "Employers can ask for a cohort on a platform, a career path, or a mix of cloud, security, data, and cost topics. Cohort length and fees are confirmed when the class is scheduled.",
    image: "/images/areas/hero-corporate.jpg",
    primary: { href: "/contact", label: "Ask about a cohort" },
    secondary: { href: "/courses", label: "View the catalogue" },
  },
];

const technologies = [
  {
    href: "/platforms",
    title: "Cloud platforms",
    copy: "Courses on how AWS, Microsoft Azure, and Google Cloud accounts and core services are organised.",
    image: "/images/areas/cloud-platforms.jpg",
  },
  {
    href: "/learning-paths#ai-engineer",
    title: "AI and data",
    copy: "Machine learning, generative AI, data engineering, pipelines, and analytics.",
    image: "/images/areas/ai.jpg",
  },
  {
    href: "/learning-paths#devops-engineer",
    title: "DevOps",
    copy: "Delivery workflows, infrastructure as code, automation, and containers.",
    image: "/images/areas/devops.jpg",
  },
  {
    href: "/learning-paths#cloud-security-engineer",
    title: "Security",
    copy: "Identity, secure architecture, and day-to-day cloud security operations.",
    image: "/images/areas/security.jpg",
  },
  {
    href: "/courses",
    title: "Data and analytics",
    copy: "Databases, pipelines, and analytics workloads taught as professional courses.",
    image: "/images/areas/analytics.jpg",
  },
  {
    href: "/learning-paths#finops-practitioner",
    title: "FinOps",
    copy: "Cost visibility, allocation, and optimisation. No certification is claimed.",
    image: "/images/areas/finops.jpg",
  },
];

type LandingProps = { courses: Course[] };

export function Landing({ courses }: LandingProps) {
  const preview = courses.slice(0, 3);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div>
      <section
        className="ct-hero"
        aria-roledescription="carousel"
        aria-label="Highlights"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="ct-hero-viewport">
          <div className="ct-hero-track" style={{ transform: `translateX(-${slide * 100}%)` }}>
            {heroSlides.map((item, index) => (
              <div className="ct-hero-slide" key={item.image} aria-hidden={index !== slide}>
                <div className="ct-wrap ct-hero-grid">
                  <div>
                    <h1>
                      {item.title}<span>{item.accent}</span>{item.rest}
                    </h1>
                    <p>{item.copy}</p>
                    <div className="ct-hero-actions">
                      <Link className="ct-btn" href={item.primary.href} tabIndex={index === slide ? 0 : -1}>
                        {item.primary.label}
                      </Link>
                      <Link className="ct-btn ct-btn-line" href={item.secondary.href} tabIndex={index === slide ? 0 : -1}>
                        {item.secondary.label}
                      </Link>
                    </div>
                  </div>
                  <div className="ct-orbits">
                    <span className="ct-blob y" />
                    <span className="ct-blob r" />
                    <span className="ct-blob b" />
                    <img src={item.image} alt="" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="ct-hero-dots">
          {heroSlides.map((item, index) => (
            <button
              key={item.image}
              type="button"
              aria-label={`Show slide ${index + 1}`}
              aria-current={index === slide ? "true" : undefined}
              onClick={() => setSlide(index)}
            />
          ))}
        </div>
      </section>
      <div className="ct-stripe" aria-hidden="true">
        <span /><span /><span /><span />
      </div>

      <section className="ct-section">
        <div className="ct-wrap ct-split">
          <div className="ct-orbits ct-orbits-flat">
            <span className="ct-blob y" />
            <span className="ct-blob r" />
            <span className="ct-blob b" />
            <img src="/images/areas/section-explore.jpg" alt="" />
          </div>
          <div>
            <h2>Explore our cloud courses and consulting conversations</h2>
            <p className="ct-lead">
              Organisations can ask for an assessment of how they use cloud platforms.
              Professionals can follow a published course or a career path.
            </p>
            <Link className="ct-btn" href="/courses">Browse the catalogue</Link>
          </div>
        </div>
      </section>

      <section className="ct-section ct-band" id="consulting">
        <div className="ct-wrap ct-split">
          <div>
            <h2>Cloud consulting <span>services</span></h2>
            <p className="ct-lead">
              A consulting conversation covers readiness, a target shape for the environment,
              migration order, security, and what the team still needs to learn. Scope, fees,
              and timing are confirmed when an engagement is agreed.
            </p>
            <Link className="ct-btn" href="/contact">Start now</Link>
          </div>
          <div className="ct-orbits">
            <span className="ct-blob y" />
            <span className="ct-blob r" />
            <img className="is-round" src="/images/areas/section-consulting.jpg" alt="" />
          </div>
        </div>
        <div className="ct-wrap ct-icons">
          <article>
            <i className="fa fa-handshake-o" aria-hidden="true" />
            <h3>A clear starting point</h3>
            <p>Readiness, architecture, and a practical order of work before a migration begins.</p>
          </article>
          <article id="managed">
            <i className="fa fa-clock-o" aria-hidden="true" />
            <h3>Operations after go-live</h3>
            <p>Monitoring, backup, and support conversations for teams that already run cloud workloads.</p>
          </article>
          <article>
            <i className="fa fa-shield" aria-hidden="true" />
            <h3>Security in the design</h3>
            <p>Identity, boundaries, and operations are part of the course catalogue and the consulting conversation.</p>
          </article>
        </div>
      </section>

      <section className="ct-section" id="migration">
        <div className="ct-wrap ct-split">
          <div className="ct-pair">
            <img src="/images/areas/section-training-a.jpg" alt="" />
            <img src="/images/areas/section-training-b.jpg" alt="" />
          </div>
          <div>
            <h2>Cloud computing training for students and professionals</h2>
            <p className="ct-lead">
              The catalogue runs from foundations through advanced topics. A career path
              shows the skills in order. Completing a course does not award an AWS,
              Microsoft, or Google certification.
            </p>
            <Link className="ct-btn" href="/learning-paths">See career path</Link>
          </div>
        </div>
        <div className="ct-wrap ct-icons">
          <article>
            <i className="fa fa-laptop" aria-hidden="true" />
            <h3>Current cloud topics</h3>
            <p>AWS, Microsoft Azure, Google Cloud, AI, data, DevOps, security, and FinOps.</p>
          </article>
          <article>
            <i className="fa fa-calendar" aria-hidden="true" />
            <h3>Cohorts when scheduled</h3>
            <p>Duration and fees stay blank until a class is confirmed.</p>
          </article>
          <article>
            <i className="fa fa-book" aria-hidden="true" />
            <h3>A published catalogue</h3>
            <p>Every course is listed with its level, platform, and place in the sequence.</p>
          </article>
        </div>
      </section>

      <section className="ct-section ct-band" id="corporate">
        <div className="ct-wrap ct-split">
          <div className="ct-pair">
            <img src="/images/areas/section-security-a.jpg" alt="" />
            <img src="/images/areas/section-security-b.jpg" alt="" />
          </div>
          <div>
            <h2>Cloud computing training services for <span>corporates</span></h2>
            <p className="ct-lead">
              Employers can ask for a cohort on a platform, a career path, or a mix of
              cloud, security, data, and cost topics. Cohort length and fees are confirmed
              when the class is scheduled.
            </p>
            <Link className="ct-btn" href="/contact">Start now</Link>
          </div>
        </div>
        <div className="ct-wrap ct-icons">
          <article>
            <i className="fa fa-users" aria-hidden="true" />
            <h3>Across roles</h3>
            <p>Foundations for people new to cloud, and later courses for engineers already operating a platform.</p>
          </article>
          <article>
            <i className="fa fa-cloud" aria-hidden="true" />
            <h3>Three platforms</h3>
            <p>AWS, Microsoft Azure, and Google Cloud courses can be combined in one cohort.</p>
          </article>
          <article>
            <i className="fa fa-envelope" aria-hidden="true" />
            <h3>Ask for a proposal</h3>
            <p>Use the contact form and choose corporate training or a cloud assessment.</p>
          </article>
        </div>
      </section>

      <section className="ct-section">
        <div className="ct-wrap">
          <h2>Technologies covered</h2>
          <div className="ct-tech">
            {technologies.map((item) => (
              <Link className="ct-card" href={item.href} key={item.title}>
                <img src={item.image} alt="" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <span>Discover</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ct-section ct-band">
        <div className="ct-wrap">
          <h2>What is on the site today</h2>
          <p className="ct-lead">
            These numbers are the published catalogue, not a claim about learners or years in business.
          </p>
          <div className="ct-stats">
            <div>
              <strong>{courses.length}</strong>
              Published courses
            </div>
            <div>
              <strong>3</strong>
              Cloud platforms
            </div>
            <div>
              <strong>{learningPaths.length}</strong>
              Career paths
            </div>
          </div>
          {preview.length > 0 ? (
            <div className="ct-tech" style={{ marginTop: 28 }}>
              {preview.map((course) => (
                <Link className="ct-card" href={`/courses/${course.slug}`} key={course.slug}>
                  <img src={course.image} alt="" />
                  <div>
                    <h3>{course.title}</h3>
                    <p>{course.platform} · {course.level}</p>
                    <span>View course</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
