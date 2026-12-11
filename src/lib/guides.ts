import { guides, type Guide } from "@/content/guides";

// Content is hand-edited, so guard the one invariant routing depends on.
function assertUniqueSlugs(list: Guide[]): void {
  const seen = new Set<string>();
  for (const { slug } of list) {
    if (seen.has(slug)) throw new Error(`Duplicate guide slug: "${slug}"`);
    seen.add(slug);
  }
}

assertUniqueSlugs(guides);

export function getGuides(): Guide[] {
  return guides;
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

// Dates are stored as ISO days; pin the zone so the month never shifts with the server's clock.
export function formatGuideDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
