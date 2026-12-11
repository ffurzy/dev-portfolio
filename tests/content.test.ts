import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { guides } from "../src/content/guides";
import { projects } from "../src/content/projects";
import { site } from "../src/content/site";

const publicDir = join(__dirname, "..", "public");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe("projects", () => {
  it("have unique, url-safe slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(slugPattern);
  });

  it("point to images that exist in public/", () => {
    for (const p of projects) {
      for (const { src } of [p.cover, ...p.images]) {
        expect(existsSync(join(publicDir, src)), `${p.slug}: ${src}`).toBe(true);
      }
    }
  });

  it("describe every image instead of repeating the title", () => {
    for (const p of projects) {
      for (const { src, alt } of [p.cover, ...p.images]) {
        expect(alt.trim().length, `${p.slug}: ${src}`).toBeGreaterThan(p.title.length);
      }
      expect(p.seoTitle.length, p.slug).toBeLessThanOrEqual(60);
    }
  });

  it("have the copy the pages render", () => {
    for (const p of projects) {
      expect(p.title.trim(), p.slug).not.toBe("");
      expect(p.summary.trim(), p.slug).not.toBe("");
      expect(p.description.length, p.slug).toBeGreaterThan(0);
      expect(p.stack.length, p.slug).toBeGreaterThan(0);
    }
  });

  it("link out over https only", () => {
    for (const p of projects) {
      for (const href of Object.values(p.links)) {
        expect(href, p.slug).toMatch(/^https:\/\//);
      }
    }
  });
});

describe("guides", () => {
  it("have unique, url-safe slugs", () => {
    const slugs = guides.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(slugPattern);
  });

  it("keep titles and summaries inside search snippet limits", () => {
    for (const g of guides) {
      expect(g.metaTitle.length, g.slug).toBeLessThanOrEqual(60);
      expect(g.summary.length, g.slug).toBeLessThanOrEqual(155);
      expect(g.published, g.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(g.updated >= g.published, g.slug).toBe(true);
    }
  });

  it("link only to pages that exist", () => {
    const routes = new Set([
      "/services",
      "/contact",
      "/guides",
      ...guides.map((g) => `/guides/${g.slug}`),
    ]);
    for (const g of guides) {
      expect(g.sections.length, g.slug).toBeGreaterThan(0);
      for (const section of g.sections) {
        for (const block of section.blocks) {
          if (block.type === "text" && block.more) {
            expect(routes.has(block.more.href), `${g.slug}: ${block.more.href}`).toBe(
              true,
            );
            expect(block.more.href, g.slug).not.toBe(`/guides/${g.slug}`);
          }
        }
      }
    }
  });
});

describe("site", () => {
  it("has a canonical https url without a trailing slash", () => {
    expect(site.url).toMatch(/^https:\/\/[^/]+$/);
  });

  it("names the city in the title and description", () => {
    expect(site.title).toContain(site.location.city);
    expect(site.description).toContain(site.location.city);
    expect(site.location.areaServed.length).toBeGreaterThan(0);
  });

  // Search results cut titles near 60 characters and descriptions near 155.
  it("keeps page titles and descriptions inside search snippet limits", () => {
    const titles = [
      site.title,
      ...Object.values(site.pages).map((page) =>
        page.absoluteTitle ? page.title : `${page.title} — ${site.name}`,
      ),
    ];
    for (const title of titles) expect(title.length, title).toBeLessThanOrEqual(60);

    const descriptions = [
      site.description,
      ...Object.values(site.pages).map((p) => p.description),
    ];
    for (const text of descriptions) expect(text.length, text).toBeLessThanOrEqual(155);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it("has usable contact links", () => {
    expect(site.links.email).toMatch(/^mailto:[^@\s]+@[^@\s]+$/);
    for (const href of [site.links.github, site.links.linkedin]) {
      if (href) expect(href).toMatch(/^https:\/\//);
    }
  });
});
