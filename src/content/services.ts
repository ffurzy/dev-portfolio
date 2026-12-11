export type ServicePackage = {
  name: string;
  price: string;
  text: string;
};

// One source for prices: the services page and the pricing guide both render this list,
// so a price change cannot leave the two pages disagreeing.
export const packages: ServicePackage[] = [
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
