import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getGuides } from "@/lib/guides";
import { getProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/services`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/guides`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/about`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${site.url}/contact`, changeFrequency: "yearly", priority: 0.5 },
  ];
  const projects: MetadataRoute.Sitemap = getProjects().map((project) => ({
    url: `${site.url}/projects/${project.slug}`,
    changeFrequency: "yearly",
    priority: 0.7,
  }));
  const guides: MetadataRoute.Sitemap = getGuides().map((guide) => ({
    url: `${site.url}/guides/${guide.slug}`,
    lastModified: guide.updated,
    changeFrequency: "yearly",
    priority: 0.6,
  }));
  return [...pages, ...projects, ...guides];
}
