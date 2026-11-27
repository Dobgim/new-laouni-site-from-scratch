/**
 * ============================================================
 *  BLOG POSTS — each becomes /blog/[slug].
 *  Body is a list of blocks. In text you can link to pages with
 *  markdown-style links: [Tent hire](/equipment-hire/tents-marquees)
 *  and use **bold**.
 * ============================================================
 */
import { site } from "@/config/site";
import type { ImageKey } from "@/config/images";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "tip"; text: string };

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  image: ImageKey;
  date: string; // ISO
  readMinutes: number;
  author: string;
  related: { categories: string[]; events: string[] };
  body: Block[];
};

export const blogCategories = ["Planning guides", "Tents & venues", "Weddings"] as const;

export const posts: Post[] = [
  {
    slug: "how-many-chairs-and-tables-for-150-guests",
    title: "How many chairs and tables do I need for 150 guests?",
    metaTitle: "How Many Chairs & Tables for 150 Guests?",
    description:
      "A simple guide to working out chairs, tables, tablecloths, crockery and glasses for a 150-guest event — for round tables, banquet tables and cocktail layouts.",
    category: "Planning guides",
    image: "ballroom",
    date: "2026-09-12",
    readMinutes: 6,
    author: `${site.name} team`,
    related: { categories: ["furniture", "catering", "tents-marquees"], events: ["weddings", "corporate"] },
    body: [
      { type: "p", text: "Getting your numbers right is the single most important part of ordering event hire. Order too little and guests are left standing; order too much and you've paid for chairs nobody sat in. Here's how we work it out for a **150-guest event**." },
      { type: "h2", text: "Step 1: Choose your layout" },
      { type: "p", text: "Your layout decides almost everything else. There are three common choices:" },
      { type: "ul", items: ["**Round tables** — 10 guests per 1.8m round. Sociable and classic for weddings.", "**Banquet (trestle) tables** — 8 guests per 1.8m table, joined into long rows. Fits more people in less space.", "**Cocktail style** — standing tables with seating for about 30% of guests. Great for launches and relaxed parties."] },
      { type: "h2", text: "Step 2: The numbers for 150 guests" },
      { type: "table", head: ["Item", "Round tables", "Banquet tables", "Cocktail"], rows: [
        ["Chairs", "150 (+8 spare)", "150 (+8 spare)", "45"],
        ["Tables", "15 rounds", "19 trestles", "25 poseur tables"],
        ["Tablecloths", "15 round cloths", "19 trestle cloths", "25 cocktail cloths"],
        ["Dinner plates", "165", "165", "—"],
        ["Side plates", "165", "165", "165"],
        ["Cutlery sets", "165", "165", "165"],
        ["Wine glasses", "165", "165", "300"],
        ["Water glasses", "165", "165", "150"],
        ["Tent size", "± 225 m²", "± 180 m²", "± 120 m²"],
      ] },
      { type: "tip", text: "Always add about 10% spare crockery and glassware. Something always gets dropped, and dessert often needs clean side plates." },
      { type: "h2", text: "Step 3: Don't forget the extras" },
      { type: "ul", items: ["A head table or sweetheart table, and its linen.", "Tables for the cake, gifts, buffet and bar — usually 4–6 trestles.", "Chairs for the band, DJ and photographer's meals.", "Lounge furniture if the evening runs late."] },
      { type: "h2", text: "Let the calculator do it" },
      { type: "p", text: "Our [guest calculator](/quote) works all of this out automatically. Enter your guest number and layout, and add the whole recommendation to your quote with one click. Then browse [furniture hire](/equipment-hire/furniture) and [catering equipment](/equipment-hire/catering) to fine-tune." },
    ],
  },
  {
    slug: "stretch-tent-vs-marquee",
    title: "Stretch tent vs marquee: which is right for your event?",
    metaTitle: "Stretch Tent vs Marquee: Which to Choose?",
    description:
      "Stretch tents and frame marquees both turn an open space into a venue. Compare looks, ground, weather, capacity and price to choose the right one.",
    category: "Tents & venues",
    image: "weddingTentDance",
    date: "2026-08-20",
    readMinutes: 5,
    author: `${site.name} team`,
    related: { categories: ["tents-marquees", "sound-lighting", "infrastructure"], events: ["weddings", "festivals"] },
    body: [
      { type: "p", text: `A tent is the biggest decision for any outdoor event in ${site.city}. It decides how many guests you can seat, how your photos look and how you cope if the weather turns. Here's how the two most popular options compare.` },
      { type: "h2", text: "Stretch tents: flexible and photogenic" },
      { type: "p", text: "Stretch tents are made from a single, flexible fabric pulled over poles. They can be pitched high or low, open or closed, and even wrapped around trees and buildings." },
      { type: "ul", items: ["Work on uneven ground, slopes and awkward gardens.", "Sides can be raised for an open, airy feel.", "Look beautiful in photos, especially with fairy lights.", "Usually installed in a few hours on the day."] },
      { type: "h2", text: "Frame marquees: structured and weatherproof" },
      { type: "p", text: "Marquees use an aluminium frame with straight walls and a peaked roof. Inside, there are no central poles, so every square metre is usable." },
      { type: "ul", items: ["Clear span — no poles blocking views.", "Straight walls make formal layouts and staging easy.", "Better in heavy rain and wind with full sidewalls.", "Easy to dress with ceiling liners and draping."] },
      { type: "h2", text: "Side-by-side comparison" },
      { type: "table", head: ["", "Stretch tent", "Frame marquee"], rows: [
        ["Look", "Organic, modern, relaxed", "Classic, formal, ballroom-like"],
        ["Ground", "Uneven ground is fine", "Needs fairly level ground"],
        ["Weather", "Good, sides can be closed", "Excellent, fully enclosed"],
        ["Install time", "3–5 hours", "Often the day before"],
        ["Price", "Usually lower", "Usually higher"],
      ] },
      { type: "tip", text: "Not sure? Ask for a free site visit. We'll look at your ground, access and guest numbers and recommend the best option." },
      { type: "h2", text: "Our recommendation" },
      { type: "p", text: "For garden and farm weddings under 200 guests, a stretch tent usually wins on looks and value. For formal galas, winter events and anything with a stage, choose a marquee. Browse our [marquee and tent hire](/equipment-hire/tents-marquees) and add [lighting](/equipment-hire/sound-lighting) to finish the look." },
    ],
  },
  {
    slug: "wedding-hire-checklist",
    title: "The complete wedding hire checklist",
    metaTitle: "Wedding Hire Checklist: Everything to Rent",
    description:
      "A complete wedding hire checklist covering ceremony, reception, catering, décor, lighting, power and guest comfort — so nothing is forgotten on the big day.",
    category: "Weddings",
    image: "weddingRoundTable",
    date: "2026-07-05",
    readMinutes: 7,
    author: `${site.name} team`,
    related: { categories: ["decor", "furniture", "catering"], events: ["weddings", "planning"] },
    body: [
      { type: "p", text: "Weddings involve more hired items than almost any other event. Use this checklist with your planner or venue to make sure nothing is missed — then build your order on our [quote page](/quote)." },
      { type: "h2", text: "Ceremony" },
      { type: "ul", items: ["Ceremony chairs (Tiffany or Wimbledon), one per guest", "Arch or backdrop", "Aisle runner and aisle décor", "Signing table and two chairs", "Sound system and wireless microphone for vows", "Gazebo or umbrellas for shade"] },
      { type: "h2", text: "Reception" },
      { type: "ul", items: ["Tent or marquee (if outdoors), with flooring and liner", "Guest tables and chairs", "Head table or sweetheart table", "Cake, gift and welcome tables", "Dance floor", "Lounge area for later in the evening"] },
      { type: "h2", text: "Tableware & catering" },
      { type: "ul", items: ["Tablecloths and napkins", "Charger plates, dinner and side plates", "Cutlery sets", "Wine, water and champagne glasses", "Chafing dishes for buffets", "Bar fridges and urns for coffee"] },
      { type: "h2", text: "Décor & lighting" },
      { type: "ul", items: ["Centrepieces and candles", "Fairy light canopy or festoon lights", "Uplighters for walls and trees", "Light-up letters (MR & MRS, LOVE)", "Flower wall for photos"] },
      { type: "h2", text: "Behind the scenes" },
      { type: "ul", items: ["Generator if the venue has no reliable power", "Luxury toilet trailer for farm and garden venues", "Patio heaters for winter evenings", "Golf carts or a shuttle for long walks from parking"] },
      { type: "tip", text: "Book the big items — tent, chairs and toilets — first. These sell out earliest in peak wedding season." },
      { type: "h2", text: "Want someone else to handle it?" },
      { type: "p", text: "Our [Décor & Styling](/pricing) and [Full Event Planning](/events/planning) packages take the whole checklist off your hands. See [wedding hire](/events/weddings) for ideas." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
