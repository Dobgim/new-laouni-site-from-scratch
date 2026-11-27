/**
 * ============================================================
 *  BUSINESS DETAILS — edit everything in this one file.
 *  Every page, the footer, SEO tags, JSON-LD schema, WhatsApp
 *  links and the quote builder read from here.
 *
 *  ⚠️ All values below are PLACEHOLDERS. Replace them with your
 *  real business name, number, email, address and links before
 *  going live.
 * ============================================================
 */
export const site = {
  name: "Aurum Event Hire", // [YOUR BUSINESS NAME]
  shortName: "Aurum",
  tagline: "Premium event & party hire",
  /** Live domain, no trailing slash. Used for canonical URLs, sitemap and Open Graph. */
  url: "https://www.example.co.za",

  city: "Johannesburg", // [CITY]
  region: "Gauteng",
  country: "South Africa", // [COUNTRY]
  countryCode: "ZA",
  foundedYear: 2014,

  /** Shown on the site */
  phoneDisplay: "+27 00 000 0000", // [NUMBER]
  /** Used in tel: links — digits with country code */
  phoneHref: "+27000000000",
  /** WhatsApp number in international format, digits only (no +, no spaces) */
  whatsappNumber: "27000000000",
  email: "hello@example.co.za", // [EMAIL]

  address: {
    street: "00 Example Road, Industrial Park", // [ADDRESS]
    locality: "Johannesburg",
    region: "Gauteng",
    postalCode: "2000",
    country: "ZA",
  },
  geo: { lat: -26.2041, lng: 28.0473 },
  /** What Google Maps should search for on the contact-page map */
  mapQuery: "Johannesburg, South Africa",

  hours: [
    { days: "Monday – Friday", time: "08:00 – 17:00" },
    { days: "Saturday", time: "08:00 – 13:00" },
    { days: "Sunday & public holidays", time: "Event deliveries only" },
  ],
  /** Same hours in schema.org format */
  hoursSchema: ["Mo-Fr 08:00-17:00", "Sa 08:00-13:00"],

  currency: { symbol: "R", code: "ZAR", locale: "en-ZA" },

  socials: {
    instagram: "https://www.instagram.com/", // [Instagram URL]
    facebook: "https://www.facebook.com/", // [Facebook URL]
    tiktok: "https://www.tiktok.com/", // [TikTok URL]
  },
  /** [Google Business profile link] — replace with your g.page / maps link */
  googleBusinessUrl: "https://www.google.com/maps/search/?api=1&query=event+hire+Johannesburg",

  /** Homepage stats strip */
  stats: [
    { value: 2500, suffix: "+", label: "Events delivered" },
    { value: 10000, suffix: "+", label: "Items in stock" },
    { value: 8, suffix: "", label: "Areas served" },
    { value: 12, suffix: "", label: "Years of experience" },
  ],
} as const;

/** Formats a price in the site currency, e.g. 1250 → "R1,250" */
export function money(amount: number, opts: { decimals?: boolean } = {}) {
  const hasCents = Math.round(amount * 100) % 100 !== 0;
  const d = opts.decimals ?? hasCents;
  return (
    site.currency.symbol +
    amount.toLocaleString("en-US", {
      minimumFractionDigits: d ? 2 : 0,
      maximumFractionDigits: d ? 2 : 0,
    })
  );
}

/** wa.me link, optionally with a pre-filled message */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsappMessage = `Hi ${site.name}, I'd like a quote for an event.`;
