export type ExperienceItem = {
  period: string;
  role: string;
};

export type PageCopy = {
  title: string;
  description: string;
  /** Set when the title already carries the name and must not get it appended. */
  absoluteTitle?: boolean;
};

export type SiteContent = {
  name: string;
  title: string;
  description: string;
  /** Canonical origin, used for metadata, sitemap and robots. */
  url: string;
  /** Where the work is based and which places it serves; feeds copy and structured data. */
  location: {
    city: string;
    region: string;
    areaServed: string[];
  };
  /** First sentence of the home hero; rendered as the page's h1. */
  heroLead: string;
  heroRest: string;
  /** First sentence of the about page; rendered as its h1. */
  aboutLead: string;
  about: string[];
  /** Search title and description per static page. Titles get the site name appended. */
  pages: Record<"services" | "about" | "contact" | "guides", PageCopy>;
  experience: ExperienceItem[];
  links: {
    github?: string;
    linkedin?: string;
    email?: string;
  };
  /** Shown in the footer and structured data once set, e.g. "+1 631 555 0100". */
  phone?: string;
  /** Opening hours for structured data, e.g. ["Mo-Fr 09:00-18:00"]. */
  hours?: string[];
};

// Add linkedin when there is a profile to show; empty hides the button.
export const site: SiteContent = {
  name: "Dmitrii Musikhin",
  title: "Sag Harbor Web Design & Development — Dmitrii Musikhin",
  description:
    "Web designer and developer in Sag Harbor, NY. Custom websites and web apps for Hamptons and Long Island businesses, fixed price, live in two to four weeks.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dmitriimusikhin.dev",
  location: {
    city: "Sag Harbor",
    region: "NY",
    areaServed: [
      "Sag Harbor",
      "East Hampton",
      "Southampton",
      "The Hamptons",
      "Long Island",
      "New York",
    ],
  },
  heroLead:
    "Dmitrii Musikhin is a web designer and developer in Sag Harbor, NY, building websites and apps for businesses across the Hamptons and New York.",
  heroRest:
    "Custom-built with TypeScript, React and Node.js, from the database to the interface, since 2023.",
  aboutLead:
    "Hi, I'm Dmitrii, a web developer in Sag Harbor, NY, freelancing since 2023.",
  about: [
    "I build websites, web apps and mobile apps end to end with TypeScript, React and Node.js, and recently finished Yandex Practicum's 20-month full-stack programme, Python included.",
    "I work with businesses across the Hamptons and New York, in person or remotely.",
  ],
  pages: {
    services: {
      title: "Hamptons Web Design & Development",
      description:
        "Custom websites and web apps for Hamptons businesses: small business sites from $2,500, fixed price, live in two to four weeks. Based in Sag Harbor, NY.",
    },
    about: {
      title: "About Dmitrii Musikhin — Web Developer in Sag Harbor, NY",
      absoluteTitle: true,
      description:
        "Dmitrii Musikhin is a freelance web developer in Sag Harbor, NY, building websites and apps for Hamptons businesses since 2023, in person or remotely.",
    },
    contact: {
      title: "Hire a Web Developer in the Hamptons",
      description:
        "Need a website or web app in the Hamptons? Send a few lines about your project and get a reply within a day. Based in Sag Harbor, NY.",
    },
    guides: {
      title: "Website Guides for Hamptons Businesses",
      description:
        "Plain guides for Hamptons business owners: what a website costs, how long it takes to build, and when a site builder is enough.",
    },
  },
  experience: [
    {
      period: "2025 — 2026",
      role: "Full-Stack Developer: Extended Program, Yandex Practicum",
    },
    { period: "2023 — now", role: "Freelance full-stack developer" },
  ],
  links: {
    github: "https://github.com/ffurzy",
    linkedin: "",
    email: "mailto:hello@dmitriimusikhin.dev",
  },
};
