import { site } from "@/content/site";
import { SectionLabel } from "@/components/section-label";
import { GhostButton } from "@/components/ghost-button";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...site.pages.services, path: "/services" });

const packages = [
  {
    name: "Small business website",
    price: "from $2,500",
    text: "Five to eight pages for a Hamptons studio, shop, restaurant or practice: your work, your story, how to reach you. Fast, easy to update, yours to keep.",
  },
  {
    name: "Website with a system",
    price: "quoted per project",
    text: "Booking, a catalogue, client log-in or a members area. A real backend behind a quiet interface, built to grow with the business.",
  },
  {
    name: "Web app or internal tool",
    price: "quoted per project",
    text: "Dashboards, admin panels, the thing your team currently runs in spreadsheets. Scoped together, then built end to end.",
  },
  {
    name: "Website care and updates",
    price: "$150 / month",
    text: "Hosting, backups, security updates and small changes when you need them, so the site keeps working after launch.",
  },
];

export default function ServicesPage() {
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
    </article>
  );
}
