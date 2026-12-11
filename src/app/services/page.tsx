import Link from "next/link";
import { site } from "@/content/site";
import { packages } from "@/content/services";
import { getGuides } from "@/lib/guides";
import { SectionLabel } from "@/components/section-label";
import { GhostButton } from "@/components/ghost-button";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...site.pages.services, path: "/services" });

export default function ServicesPage() {
  const guides = getGuides();
  return (
    <article className="mt-section-sm md:mt-section">
      <SectionLabel as="p">Services</SectionLabel>

      <div className="mt-element max-w-[600px] space-y-element text-subheading">
        <h1 className="text-ink">
          Web design and development for businesses in the Hamptons and New York.
        </h1>
        <p className="text-graphite">
          Custom websites and web apps, built from scratch in Sag Harbor at a fixed price
          agreed before work starts.
        </p>
      </div>

      <section className="mt-section-sm md:mt-section">
        <SectionLabel>Websites and web apps I build</SectionLabel>
        <dl className="mt-element grid max-w-[720px] grid-cols-1 gap-y-[30px] sm:grid-cols-[200px_1fr] sm:gap-x-[40px]">
          {packages.map((item) => (
            <div key={item.name} className="contents">
              <dt className="text-body text-ink">
                {item.name}
                <span className="mt-[4px] block text-meta text-ash">{item.price}</span>
              </dt>
              <dd className="max-w-[480px] text-body text-graphite">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-section-sm md:mt-section">
        <SectionLabel>How a website project works</SectionLabel>
        <p className="mt-element max-w-[600px] text-body text-graphite">
          Just send me a message about what you need. A few lines is enough, and I usually
          reply the same day. Most sites take two to four weeks. I&apos;m in Sag Harbor,
          so if you&apos;re local, we can also meet in person.
        </p>
        <p className="mt-element max-w-[600px] text-body text-graphite">
          I work with businesses in Sag Harbor, East Hampton, Southampton and across Long
          Island, and remotely anywhere in New York.
        </p>
        <div className="mt-[30px] flex flex-wrap items-baseline gap-element">
          <GhostButton href="/contact">Get in touch</GhostButton>
          {site.links.email && (
            <a href={site.links.email} className="text-meta text-ash">
              {site.links.email.replace(/^mailto:/, "")}
            </a>
          )}
        </div>
      </section>

      <section className="mt-section-sm md:mt-section">
        <SectionLabel>Website guides</SectionLabel>
        <ul className="mt-element max-w-[720px] space-y-[10px] text-body text-ink">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
