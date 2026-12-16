export type GuideLink = {
  /** Internal route, e.g. "/services" or "/guides/website-cost-hamptons". */
  href: string;
  label: string;
};

export type GuideBlock =
  | { type: "text"; text: string; more?: GuideLink }
  /** The price list from content/services.ts. */
  | { type: "prices" };

export type GuideSection = {
  heading: string;
  blocks: GuideBlock[];
};

export type Guide = {
  slug: string;
  /** The question as people type it; rendered as the h1. */
  title: string;
  /** Browser title, 60 characters at most. */
  metaTitle: string;
  /** Meta description and the line under the title in the index. */
  summary: string;
  /** Opening paragraph: answers the question before the detail starts. */
  lead: string;
  /** ISO dates. */
  published: string;
  updated: string;
  sections: GuideSection[];
};

// Each guide answers one question a local business owner searches for before hiring anyone.
// Order here is the order in the index.
export const guides: Guide[] = [
  {
    slug: "website-cost-hamptons",
    title: "How much does a website cost in the Hamptons?",
    metaTitle: "How Much Does a Website Cost in the Hamptons?",
    summary:
      "What a small business website costs in the Hamptons, what moves the price up or down, and what you pay after launch.",
    lead: "A five-to-eight-page small business website in the Hamptons starts at $2,500 with me, fixed before work begins. Here is what moves that number up or down, and what you pay after launch.",
    published: "2026-12-11",
    updated: "2026-12-11",
    sections: [
      {
        heading: "Website prices at a glance",
        blocks: [
          { type: "prices" },
          {
            type: "text",
            text: "Every price is agreed before work starts. If the scope stays the same, so does the number.",
          },
        ],
      },
      {
        heading: "What changes the price of a website?",
        blocks: [
          {
            type: "text",
            text: "Three things decide where a project lands: how many pages need their own layout, whether the site has to do something beyond showing information, and how much of the text and photography is ready.",
          },
          {
            type: "text",
            text: "A site that shows your work, tells your story and says how to reach you sits at the low end. A restaurant with a menu and opening hours, a studio with a portfolio, a practice with a list of services: all of these fit in five to eight pages.",
          },
          {
            type: "text",
            text: "Once the site needs bookings, a catalogue, client log-in or payments, it becomes a different kind of project. There is a backend to design and test, so I quote it after we have talked through how it should work.",
          },
          {
            type: "text",
            text: "Content matters more than most people expect. If your photos and text are ready, the build moves fast. If they still have to be written or shot, that adds time, and sometimes someone else's fee.",
          },
        ],
      },
      {
        heading: "What does a website cost after launch?",
        blocks: [
          {
            type: "text",
            text: "Two things recur. The domain name renews every year with the registrar, and it stays in your name. The site also needs hosting, backups and security updates.",
          },
          {
            type: "text",
            text: "I offer two monthly plans, both in the price list above. Hosting keeps the site online, backed up and secure; care adds small changes to the content. Both are optional: the code is yours to keep, and you can host it yourself or hand it to another developer.",
          },
        ],
      },
      {
        heading: "Is a site builder cheaper than a custom website?",
        blocks: [
          {
            type: "text",
            text: "At the start, yes. If you need a page online this week and are happy to set it up and edit it yourself, a site builder costs less up front.",
          },
          {
            type: "text",
            text: "A custom site earns its price when the template stops fitting: the site is slow, the booking flow is awkward, or it looks like every other business on the same template.",
            more: {
              href: "/guides/squarespace-vs-custom-website",
              label: "Squarespace or a custom website: how to choose",
            },
          },
        ],
      },
      {
        heading: "How to get an exact quote",
        blocks: [
          {
            type: "text",
            text: "Send me a few lines about the business and what the site needs to do. I usually reply the same day with a fixed price and a timeline. If you are in or near Sag Harbor, we can also meet in person.",
            more: { href: "/services", label: "See what each package includes" },
          },
        ],
      },
    ],
  },
  {
    slug: "squarespace-vs-custom-website",
    title: "Squarespace or a custom website: which one does your business need?",
    metaTitle: "Squarespace vs a Custom Website for a Small Business",
    summary:
      "When a site builder like Squarespace is enough for a small business, and the signs that it is time for a custom website.",
    lead: "A site builder like Squarespace is the right start for many small businesses. A custom website is worth paying for once the business has outgrown the template. Here is how to tell which side you are on.",
    published: "2026-12-11",
    updated: "2026-12-11",
    sections: [
      {
        heading: "When is Squarespace enough?",
        blocks: [
          {
            type: "text",
            text: "A builder is a good choice when the site only needs to say who you are, show some photos and give a phone number, and when you would rather spend an evening setting it up than hire someone. You pay a monthly subscription, pick a template and fill it in.",
          },
          {
            type: "text",
            text: "It is also a sensible way to test an idea. If the business is new and you are not sure yet what the site should say, a template lets you find out cheaply.",
          },
        ],
      },
      {
        heading: "When does a custom website make sense?",
        blocks: [
          {
            type: "text",
            text: "The signs are practical. The template cannot do what you need, so you work around it with plug-ins and embedded forms. Pages load slowly on a phone. The site looks like several others in town because they started from the same template.",
          },
          {
            type: "text",
            text: "A custom site is designed around how your customers use it: what they look for first, how they book or get in touch, what they need to see before they call. It is built for speed, and it can grow into bookings, a catalogue or client accounts without starting over.",
          },
        ],
      },
      {
        heading: "Who owns the website in each case?",
        blocks: [
          {
            type: "text",
            text: "With a builder you rent the site. The pages live on the platform for as long as you pay the subscription, and moving elsewhere usually means rebuilding.",
          },
          {
            type: "text",
            text: "With a custom site the code is yours. You can host it where you like, change developers, or keep it running for years without a platform subscription.",
          },
        ],
      },
      {
        heading: "What does each one cost?",
        blocks: [
          {
            type: "text",
            text: "A builder is cheaper to start and costs a subscription every month for as long as the site is up. A custom small business website from me starts at $2,500 as a one-time fixed price, with optional hosting from $50 a month.",
            more: {
              href: "/guides/website-cost-hamptons",
              label: "How much does a website cost in the Hamptons?",
            },
          },
        ],
      },
      {
        heading: "How to choose",
        blocks: [
          {
            type: "text",
            text: "If the site is a business card and you are comfortable editing it, start with a builder. If the site has to bring in enquiries, take bookings or look unmistakably like your business, go custom.",
          },
          {
            type: "text",
            text: "Not sure? Send me a link to what you have and I will tell you honestly whether it is worth replacing.",
            more: { href: "/contact", label: "Get in touch" },
          },
        ],
      },
    ],
  },
  {
    slug: "how-long-to-build-a-website",
    title: "How long does it take to build a website?",
    metaTitle: "How Long Does It Take to Build a Website?",
    summary:
      "A small business website takes two to four weeks. A step-by-step look at the build, and what to have ready so it doesn't stall.",
    lead: "Most small business websites I build take two to four weeks from the first message to launch. Here is what happens in that time, and what tends to slow it down.",
    published: "2026-12-11",
    updated: "2026-12-11",
    sections: [
      {
        heading: "A typical website timeline",
        blocks: [
          {
            type: "text",
            text: "The first days go to scope. You tell me about the business and what the site needs to do, and I come back with a fixed price and a list of pages.",
          },
          {
            type: "text",
            text: "Design comes next: the look of the site and its main pages, for you to react to. This is the cheapest moment to change direction.",
          },
          {
            type: "text",
            text: "Then the build. Every page, on phones and on desktops, with your real text and photos.",
          },
          {
            type: "text",
            text: "The last days are for checking and launch: the contact form, page speed, search settings, connecting the domain.",
          },
        ],
      },
      {
        heading: "What slows a website project down?",
        blocks: [
          {
            type: "text",
            text: "Most often, content. A site can be designed and built in two weeks and then wait a month for photos and text. If you have them ready, or decide early who will write and shoot them, the schedule holds.",
          },
          {
            type: "text",
            text: "Slow answers are the second cause. A quick yes or no on a design keeps things moving; a week of silence adds a week.",
          },
        ],
      },
      {
        heading: "Which websites take longer than four weeks?",
        blocks: [
          {
            type: "text",
            text: "Sites with a system behind them: bookings, a catalogue, client log-in, payments. These need a backend, testing with real data and a few rounds with the people who will use it. I give a timeline together with the quote, once we have talked through how it should work.",
            more: {
              href: "/guides/website-cost-hamptons",
              label: "How much does a website cost in the Hamptons?",
            },
          },
        ],
      },
      {
        heading: "What to have ready before we start",
        blocks: [
          {
            type: "text",
            text: "A short description of the business and who the site is for. Your logo, if you have one. Photos, or a plan for getting them. Two or three websites you like, and a sentence on why. Access to your domain, if you already own one.",
          },
          {
            type: "text",
            text: "None of it has to be perfect. A few lines is enough to start, and I usually reply the same day.",
            more: { href: "/contact", label: "Tell me about your project" },
          },
        ],
      },
    ],
  },
];
