import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage, PointGrid } from "@/components/marketing/MarketingPage";
import {
  academyAudiences,
  careerStarts,
  deliveryModels,
  enterpriseSteps,
} from "@/lib/profile";

export const metadata: Metadata = {
  title: "Cloud Academy",
  description:
    "IntelliAfrica Cloud Academy: career paths, corporate cohorts, practical work, and exam preparation that does not itself award a vendor certification.",
};

export default function AcademyPage() {
  return (
    <MarketingPage
      kicker="Training and certification"
      title="Cloud Academy"
      lede="Assess, learn, practise, build a project, prepare for an exam where one exists, then look for workplace experience. A course is preparation. It does not award an AWS, Microsoft, or Google credential."
    >
      <section className="ct-section">
        <div className="ct-wrap">
          <h2>What career do you want?</h2>
          <p className="ct-lead">
            Start from the role. The catalogue is easier to read that way than as a list of exam codes.
            Vendor catalogues change, so the live course list is the source of what IntelliAfrica currently teaches.
          </p>
          <div className="ct-chip-row">
            {careerStarts.map((item) => (
              <Link key={item.href} href={item.href}>{item.title}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ct-section ct-band">
        <div className="ct-wrap">
          <h2>Who the academy is for</h2>
          <PointGrid items={academyAudiences} />
        </div>
      </section>

      <section className="ct-section" id="platforms">
        <div className="ct-wrap">
          <h2>Platforms taught as IntelliAfrica courses</h2>
          <div className="ct-features">
            <article>
              <h3><Link href="/platforms/aws">Amazon Web Services</Link></h3>
              <p>
                Published courses cover fundamentals, architecture, DevOps, and solutions architecture.
                They are not an official AWS programme.
              </p>
            </article>
            <article>
              <h3><Link href="/platforms/azure">Microsoft Azure</Link></h3>
              <p>
                Published courses cover fundamentals, administration, architecture, and AI services.
                Microsoft also offers shorter Applied Skills credentials. This site does not issue those.
              </p>
            </article>
            <article>
              <h3><Link href="/platforms/google-cloud">Google Cloud</Link></h3>
              <p>
                Published courses cover fundamentals, infrastructure, and data and AI.
                They are separate from Google&apos;s own career certificates and professional exams.
              </p>
            </article>
            <article>
              <h3><Link href="/platforms/finops">FinOps</Link></h3>
              <p>
                Published courses cover the cost practice and the Foundation study targets, including Practitioner, Engineer, Containers, FOCUS Analyst, AI Value, Technology Value, and Professional.
                Completing a course does not award a FinOps certification.
              </p>
            </article>
            <article>
              <h3><Link href="/platforms/alibaba-cloud">Alibaba Cloud</Link></h3>
              <p>
                Published courses follow the Academy chart: practitioner, associate, professional, and expert study targets across computing, security, operations, generative AI, cloud native, and data.
                Completing a course does not award an Alibaba Cloud certification.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="ct-section ct-band" id="labs">
        <div className="ct-wrap">
          <h2>Practise, then show the work</h2>
          <p className="ct-lead">
            A professional path is meant to combine course knowledge, hands-on exercises, and a project
            the learner can talk about. Where a class includes a lab, it is part of that course, not a
            separate promise of a production environment.
          </p>
          <ul className="ct-list">
            {deliveryModels.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ct-section" id="enterprise">
        <div className="ct-wrap">
          <h2>Enterprise Cloud Academy</h2>
          <p className="ct-lead">
            An employer can buy a programme for a team rather than a pile of unrelated courses.
            The sequence below is the shape of that conversation.
          </p>
          <ol className="ct-steps">
            {enterpriseSteps.map((step, index) => (
              <li key={step}>
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ct-section ct-band" id="talent">
        <div className="ct-wrap">
          <h2>Workplace learning and talent</h2>
          <p className="ct-lead">
            CloudTalent is a placement conversation: people who have followed a path, done the practical
            work, and can be introduced to an employer. It is not a guarantee of a job. Internships and
            workplace learning happen when a host organisation agrees.
          </p>
          <div className="ct-features">
            <article>
              <h3>Skills picture</h3>
              <p>
                Before a corporate cohort, we can look at fundamentals, architecture, networking, security,
                DevOps, data, AI, FinOps, and governance, then recommend courses against the gaps.
              </p>
            </article>
            <article>
              <h3>Executives</h3>
              <p>
                Short briefings for boards and leadership on cloud economics, risk, security, AI, residency,
                and governance. Length is confirmed when the session is booked.
              </p>
            </article>
            <article>
              <h3>Campus</h3>
              <p>
                A university or college can ask for faculty development, student pathways, labs, and workplace
                learning as one institutional arrangement rather than single seats.
              </p>
            </article>
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
