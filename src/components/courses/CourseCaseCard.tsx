import Image from "next/image";
import Link from "next/link";

type CourseCaseCardProps = {
  href: string;
  title: string;
  description: string;
  image: string;
  tags?: string[];
  kicker?: string;
  stat?: string;
  quote?: string;
};

export function CourseCaseCard({
  href,
  title,
  description,
  image,
  tags = [],
  kicker,
  stat,
  quote,
}: CourseCaseCardProps) {
  const visibleTags = tags.filter(Boolean);

  return (
    <article className="case-card">
      <Link className="case-card-media" href={href} aria-label={title}>
        <Image src={image} alt="" width={960} height={540} sizes="(max-width: 767px) 100vw, 50vw" />
      </Link>
      <div className="case-card-body">
        {visibleTags.length ? (
          <ul className="case-card-tags">
            {visibleTags.map((tag, index) => (
              <li key={`${tag}-${index}`} className={index === 0 ? undefined : "is-outline"}>
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        {kicker ? <p className="case-card-kicker">{kicker}</p> : null}
        <h3 className="case-card-title">
          <Link href={href}>{title}</Link>
        </h3>
        {stat ? <p className="case-card-stat">{stat}</p> : null}
        <p className="case-card-text">{description}</p>
        {quote ? <blockquote className="case-card-quote">{quote}</blockquote> : null}
      </div>
    </article>
  );
}
