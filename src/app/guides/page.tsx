import Link from "next/link";
import { site } from "@/content/site";
import { SectionLabel } from "@/components/section-label";
import { formatGuideDate, getGuides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...site.pages.guides, path: "/guides" });

export default function GuidesPage() {
  const guides = getGuides();
  return (
    <article className="mt-section-sm md:mt-section">
      <SectionLabel as="p">Guides</SectionLabel>

      <h1 className="mt-element max-w-[600px] text-subheading text-ink">
        Website guides for business owners in the Hamptons: what a site costs, how long it
        takes and what to choose.
      </h1>

      <ul className="mt-section-sm max-w-[720px] space-y-[40px]">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/guides/${guide.slug}`} className="block space-y-[6px]">
              <h2 className="text-body text-ink">{guide.title}</h2>
              <p className="max-w-[480px] text-body text-graphite">{guide.summary}</p>
              <p className="text-meta text-ash">{formatGuideDate(guide.updated)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
