import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { packages } from "@/content/services";
import type { Guide, GuideBlock } from "@/content/guides";
import { SectionLabel } from "@/components/section-label";
import { GhostButton } from "@/components/ghost-button";
import { JsonLd } from "@/components/json-ld";
import { formatGuideDate, getGuideBySlug, getGuides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return getGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.metaTitle,
    absoluteTitle: true,
    description: guide.summary,
    path: `/guides/${guide.slug}`,
    type: "article",
  });
}

// Article ties the guide to the person behind the site; the breadcrumb shows where it sits.
function guideStructuredData(guide: Guide): Record<string, unknown> {
  const url = `${site.url}/guides/${guide.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.summary,
        datePublished: guide.published,
        dateModified: guide.updated,
        author: { "@id": `${site.url}/#person` },
        publisher: { "@id": `${site.url}/#person` },
        mainEntityOfPage: url,
        image: `${site.url}/opengraph-image`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guides",
            item: `${site.url}/guides`,
          },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      },
    ],
  };
}

function Block({ block }: { block: GuideBlock }) {
  if (block.type === "prices") {
    return (
      <dl className="grid grid-cols-[1fr_auto] gap-x-[40px] gap-y-[10px]">
        {packages.map((item) => (
          <div key={item.name} className="contents">
            <dt>{item.name}</dt>
            <dd className="text-ink">{item.price}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <p>
      {block.text}
      {block.more && (
        <>
          {" "}
          <Link
            href={block.more.href}
            className="text-ink underline underline-offset-[3px]"
          >
            {block.more.label}
          </Link>
        </>
      )}
    </p>
  );
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  return (
    <article className="mt-section-sm md:mt-section">
      <JsonLd data={guideStructuredData(guide)} />
      <SectionLabel as="p">Guide</SectionLabel>

      <div className="mt-element max-w-[600px] space-y-element">
        <h1 className="text-subheading text-ink">{guide.title}</h1>
        <p className="text-subheading text-graphite">{guide.lead}</p>
        <p className="text-meta text-ash">
          {site.name} · Updated{" "}
          <time dateTime={guide.updated}>{formatGuideDate(guide.updated)}</time>
        </p>
      </div>

      <div className="mt-section-sm max-w-[600px] space-y-[60px] text-body text-graphite">
        {guide.sections.map((section) => (
          <section key={section.heading} className="space-y-element">
            <h2 className="text-ink">{section.heading}</h2>
            {section.blocks.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </section>
        ))}
      </div>

      <div className="mt-section-sm max-w-[600px]">
        <p className="text-body text-graphite">
          Tell me what you need and I&apos;ll send a fixed quote, usually the same day.
        </p>
        <div className="mt-[30px] flex flex-wrap items-baseline gap-element">
          <GhostButton href="/contact">Get in touch</GhostButton>
          <Link href="/services" className="text-meta text-ash">
            See all services
          </Link>
        </div>
      </div>

      <p className="mt-section-sm text-meta text-ash md:mt-section">
        <Link href="/guides">← All guides</Link>
      </p>
    </article>
  );
}
