import { site } from "@/content/site";
import { SectionLabel } from "@/components/section-label";
import { ContactForm } from "@/components/contact-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...site.pages.contact, path: "/contact" });

export default function ContactPage() {
  const email = site.links.email?.replace(/^mailto:/, "");
  return (
    <article className="mt-section-sm md:mt-section">
      <SectionLabel as="p">Contact</SectionLabel>

      <div className="mt-element max-w-[600px] space-y-element text-subheading">
        <h1 className="text-ink">Get a website or web app built in the Hamptons.</h1>
        <p className="text-graphite">
          Write a few lines about what you need and I&apos;ll reply within a day.
        </p>
      </div>

      <div className="mt-[55px] max-w-[600px]">
        <ContactForm />
      </div>

      <p className="mt-[55px] max-w-[600px] text-meta text-ash">
        Prefer email?{" "}
        {email && (
          <a href={site.links.email} className="text-slate">
            {email}
          </a>
        )}
        {site.links.github && (
          <>
            {" · "}
            <a
              href={site.links.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate"
            >
              GitHub
            </a>
          </>
        )}
      </p>
    </article>
  );
}
