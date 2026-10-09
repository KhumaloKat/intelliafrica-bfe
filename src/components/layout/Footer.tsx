import Link from "next/link";
import { contactInfo, site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="ct-footer">
      <div className="ct-wrap ct-footer-grid">
        <div>
          <h4>{site.name}</h4>
          <p>
            Cloud transformation, AI, security, and professional training on AWS,
            Microsoft Azure, and Google Cloud. Those names describe the technology.
            They are not a claim of official partnership, and completing a course does
            not award a vendor certification. The same applies to FinOps and Alibaba Cloud.
          </p>
        </div>
        <div>
          <h4>Certificate training</h4>
          <Link href="/academy">Cloud Academy</Link>
          <Link href="/courses">Courses</Link>
          <Link href="/learning-paths">Career path</Link>
          <Link href="/professionals">For professionals</Link>
          <Link href="/platforms">AWS, Azure, Google Cloud, FinOps, Alibaba Cloud</Link>
        </div>
        <div>
          <h4>Services</h4>
          <Link href="/services/cloud360">Cloud360</Link>
          <Link href="/services/cloudmove">CloudMove</Link>
          <Link href="/services/cloudcare">CloudCare</Link>
          <Link href="/cybersecurity">CloudShield</Link>
          <Link href="/services/cloudcost360">CloudCost360</Link>
          <Link href="/ai-data">CloudAI</Link>
          <Link href="/industries">Industries</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>{contactInfo.address}</p>
          <p><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></p>
          <p><a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}>{contactInfo.phone}</a></p>
        </div>
      </div>
      <div className="ct-wrap ct-footer-end">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
