import { site } from "@/content/site";

// No headline, no button — the paragraph is the hero. Only its first sentence is the h1,
// so search engines get one clear statement; both parts flow inline as a single paragraph.
export function Hero() {
  return (
    <section className="pt-section-sm md:pt-section">
      <div className="mx-auto max-w-[600px] text-center text-subheading text-graphite">
        <h1 className="inline">{site.heroLead}</h1>{" "}
        <p className="inline">{site.heroRest}</p>
      </div>
    </section>
  );
}
