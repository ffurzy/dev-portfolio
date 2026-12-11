import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  const email = site.links.email?.replace(/^mailto:/, "");
  return (
    <footer className="mt-section-sm flex flex-wrap justify-between gap-element py-[30px] text-meta text-ash md:mt-section">
      {/* Name and town on every page: the same details a business listing carries. */}
      <span>
        © {year} {site.name} · {site.location.city}, {site.location.region}
      </span>
      <nav aria-label="Contact" className="flex flex-wrap gap-element">
        {email && <a href={site.links.email}>{email}</a>}
        {site.phone && (
          <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>
        )}
        <Link href="/guides">Guides</Link>
        <Link href="/contact">Contact</Link>
        {site.links.github && (
          <a href={site.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        )}
        {site.links.linkedin && (
          <a href={site.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        )}
      </nav>
    </footer>
  );
}
