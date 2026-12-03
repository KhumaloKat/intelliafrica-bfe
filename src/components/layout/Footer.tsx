import Link from "next/link";
import { contactInfo, programmes, site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="ct-footer">
      <div className="ct-wrap ct-footer-grid">
        <div>
          <h4>{site.name}</h4>
          <p>
            Building, farm, and energy management systems from Midrand, South
            Africa.
          </p>
        </div>
        <div>
          <h4>Programmes</h4>
          {programmes.map((programme) => (
            <Link href={`/programmes/${programme.slug}`} key={programme.slug}>
              {programme.short}
            </Link>
          ))}
        </div>
        <div>
          <h4>Academy</h4>
          <Link href="/courses">Courses</Link>
          <Link href="/consulting">Consulting</Link>
          <Link href="/about">About</Link>
          <Link href="/team">Team</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>{contactInfo.address}</p>
          <p>
            <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
          </p>
          <p>
            <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}>{contactInfo.phone}</a>
          </p>
        </div>
      </div>
      <div className="ct-wrap ct-footer-end">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
