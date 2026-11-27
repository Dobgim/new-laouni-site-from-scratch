/**
 * ============================================================
 *  EVENT TYPES — content for /events and /events/[slug].
 *  `image` and `gallery` use keys from config/images.ts.
 *  `provide[].category` links to an equipment category slug.
 *  `recommendedPackage` is a package id from data/packages.ts.
 * ============================================================
 */
import { site } from "@/config/site";
import type { ImageKey } from "@/config/images";
import type { IconName } from "@/components/ui/Icon";
import type { QA } from "./equipment";

export type EventType = {
  slug: string;
  name: string;
  navLabel: string;
  icon: IconName;
  image: ImageKey;
  heroTitle: string;
  metaTitle: string;
  metaDescription: string;
  blurb: string;
  intro: string;
  provide: { title: string; text: string; category: string }[];
  recommendedPackage: string;
  gallery: ImageKey[];
  faqs: QA[];
};

const c = site.city;

export const events: EventType[] = [
  {
    slug: "weddings",
    name: "Weddings",
    navLabel: "Weddings",
    icon: "heart",
    image: "weddingTentDining",
    heroTitle: `Wedding Hire in ${c}`,
    metaTitle: `Wedding Hire & Décor in ${c}`,
    metaDescription: `Everything for your wedding in ${c}: stretch tents, Tiffany chairs, décor, lighting, crockery and full setup by one trusted supplier.`,
    blurb: "From intimate garden ceremonies to 400-guest receptions under canvas.",
    intro:
      "Your wedding deserves a supplier who sweats the details. We provide the tent, the tables, the glow of the fairy lights and the crew who make it all appear — so you can enjoy the day.",
    provide: [
      { title: "Ceremony setup", text: "Arches, aisle runners, Tiffany and Wimbledon chairs.", category: "decor" },
      { title: "Reception furniture", text: "Round and banquet tables, chairs, lounge areas.", category: "furniture" },
      { title: "Tents & marquees", text: "Stretch tents with liners, flooring and fairy-light canopies.", category: "tents-marquees" },
      { title: "Tableware", text: "Crockery, cutlery, glassware, chargers and linen.", category: "catering" },
      { title: "Lighting & sound", text: "Speeches, first dance and party lighting.", category: "sound-lighting" },
      { title: "Guest transport", text: "VIP buggies and shuttles for estates and farms.", category: "transport" },
    ],
    recommendedPackage: "decor-styling",
    gallery: ["weddingAisle", "weddingRoundTable", "weddingDrapedHall", "weddingTentDance", "weddingCandles", "weddingKiss"],
    faqs: [
      { q: "How far in advance should I book wedding hire?", a: "Six to twelve months for peak season (September–April). Tents and popular chairs book out first." },
      { q: "Can you work with my wedding planner?", a: "Absolutely. We regularly work with planners, venues and caterers." },
      { q: "Do you set up and clear on the day?", a: "Yes, with our setup service we install before guests arrive and collect after the event or the next morning." },
      { q: "Can I see the items before my wedding?", a: "Yes, book a showroom visit to see chairs, linen and décor in person." },
      { q: "Do you do farm and garden weddings?", a: "Yes — tented farm and garden weddings are our speciality." },
    ],
  },
  {
    slug: "corporate",
    name: "Corporate Events",
    navLabel: "Corporate Events",
    icon: "briefcase",
    image: "galaHall",
    heroTitle: `Corporate Event Hire in ${c}`,
    metaTitle: `Corporate Event Hire in ${c}`,
    metaDescription: `Year-end functions, product launches, gala dinners and staff days in ${c}. Staging, AV, furniture, catering equipment and branding support.`,
    blurb: "Gala dinners, launches, year-end functions and staff days.",
    intro:
      "Corporate events run on tight schedules and higher expectations. We deliver on time, invoice properly and bring the production quality your brand deserves.",
    provide: [
      { title: "Staging & screens", text: "Stages, LED walls, podiums and branded truss.", category: "staging" },
      { title: "Sound & AV", text: "PA systems, wireless mics and technicians.", category: "sound-lighting" },
      { title: "Gala furniture", text: "Round tables, cocktail tables and lounge areas.", category: "furniture" },
      { title: "Catering equipment", text: "Tableware, buffet equipment and bar fridges.", category: "catering" },
      { title: "Power & infrastructure", text: "Generators, toilets and lighting towers.", category: "infrastructure" },
      { title: "Entertainment", text: "Photo booths, 360 booths and games.", category: "entertainment" },
    ],
    recommendedPackage: "equipment-setup",
    gallery: ["galaHall", "networking", "conferenceStage", "ballroom", "cocktails", "wineToast"],
    faqs: [
      { q: "Do you issue tax invoices?", a: "Yes, we issue formal quotes and tax invoices and can register on your supplier system." },
      { q: "Can you work after hours?", a: "Yes, we install and strike after hours to avoid disrupting your office or venue." },
      { q: "Can you brand the stage?", a: "Yes, we mount your printed banners and backdrops on truss and stages." },
      { q: "Do you supply technicians?", a: "Yes, sound, lighting and AV technicians are available for the whole event." },
      { q: "Can you handle multiple venues?", a: "Yes, we regularly supply roadshows and multi-venue campaigns." },
    ],
  },
  {
    slug: "birthdays",
    name: "Birthdays & Private Parties",
    navLabel: "Birthdays & Private Parties",
    icon: "cake",
    image: "partyToast",
    heroTitle: `Birthday & Party Hire in ${c}`,
    metaTitle: `Party Hire for Birthdays in ${c}`,
    metaDescription: `Party hire in ${c} for 1st birthdays, 21sts, 40ths, baby showers and garden parties: tables, chairs, décor, lighting and jumping castles.`,
    blurb: "Milestone birthdays, baby showers, garden parties and celebrations.",
    intro:
      "Whether it's a first birthday or a fiftieth, we bring everything you need for a party at home — tables, décor, lights and entertainment — delivered to your door.",
    provide: [
      { title: "Tables & chairs", text: "From kiddies sets to cocktail tables and lounges.", category: "furniture" },
      { title: "Décor & backdrops", text: "Flower walls, light-up numbers and centrepieces.", category: "decor" },
      { title: "Entertainment", text: "Jumping castles, photo booths and games.", category: "entertainment" },
      { title: "Party lighting", text: "Festoon lights, fairy lights and a DJ setup.", category: "sound-lighting" },
      { title: "Gazebos & tents", text: "Shade and shelter for garden parties.", category: "tents-marquees" },
      { title: "Glassware & bar", text: "Glasses, bar fridges and serving equipment.", category: "catering" },
    ],
    recommendedPackage: "equipment-only",
    gallery: ["balloonsPastel", "partyToast", "birthdayCake", "partyStringLights", "friendsDrinks", "partyCake"],
    faqs: [
      { q: "Can you deliver to my house?", a: "Yes, we deliver to homes across all our service areas." },
      { q: "Is there a minimum order?", a: "Yes, a minimum order applies for delivery. Small orders can be collected from our warehouse." },
      { q: "Do you supply light-up numbers?", a: "Yes, 1.2m light-up numbers and letters for any milestone." },
      { q: "Can I book on short notice?", a: "Often, yes — WhatsApp us and we'll check stock for your date." },
      { q: "Do you collect on Sundays?", a: "Weekend collections can be arranged at no extra charge in most areas." },
    ],
  },
  {
    slug: "sporting",
    name: "Golf Days & Sporting Events",
    navLabel: "Golf Days & Sporting Events",
    icon: "flag",
    image: "golfHole",
    heroTitle: `Golf Day & Sporting Event Hire in ${c}`,
    metaTitle: `Golf Day Hire in ${c}`,
    metaDescription: `Golf day and sporting event hire in ${c}: golf carts, gazebos, halfway-house setups, PA systems, prize-giving staging and hospitality.`,
    blurb: "Golf days, fun runs, tournaments and sponsor hospitality.",
    intro:
      "From the first tee to prize-giving, we kit out golf days and sporting events with carts, shade, sound and hospitality areas sponsors love.",
    provide: [
      { title: "Golf carts", text: "4- and 6-seater carts plus utility carts.", category: "transport" },
      { title: "Gazebos", text: "Shade for halfway houses, sponsor tees and registration.", category: "tents-marquees" },
      { title: "Sound", text: "PA for announcements and prize-giving.", category: "sound-lighting" },
      { title: "Hospitality furniture", text: "Cocktail tables, bar stools and lounges.", category: "furniture" },
      { title: "Infrastructure", text: "Toilets, barriers and generators.", category: "infrastructure" },
      { title: "Prize-giving stage", text: "Stage, podium and branded backdrop.", category: "staging" },
    ],
    recommendedPackage: "equipment-setup",
    gallery: ["golfHole", "golfClub", "networking", "cocktails", "lakesideParty", "friendsDrinks"],
    faqs: [
      { q: "How many golf carts can you supply?", a: "Ask for current availability — larger fleets can be arranged with notice." },
      { q: "Can you set up sponsor gazebos on the course?", a: "Yes, we install gazebos at tees and halfway houses with the club's permission." },
      { q: "Do you supply branding?", a: "We mount your banners and flags. Printing can be arranged through partners." },
      { q: "Can you handle fun runs?", a: "Yes, we supply barriers, gazebos, sound and toilets for fun runs and races." },
      { q: "Do carts come charged?", a: "Yes, fully charged for 18 holes." },
    ],
  },
  {
    slug: "festivals",
    name: "Festivals & Concerts",
    navLabel: "Festivals & Concerts",
    icon: "music",
    image: "festivalConfetti",
    heroTitle: `Festival & Concert Hire in ${c}`,
    metaTitle: `Festival & Concert Equipment Hire in ${c}`,
    metaDescription: `Festival and concert hire in ${c}: stages, sound, lighting, LED screens, fencing, barriers, toilets, generators and tents.`,
    blurb: "Stages, sound, power, fencing and toilets for thousands of guests.",
    intro:
      "Big crowds need serious infrastructure. We supply and build stages, sound and lighting, plus the power, fencing and sanitation behind the scenes.",
    provide: [
      { title: "Stages & screens", text: "Modular stages, truss and LED walls.", category: "staging" },
      { title: "Concert sound & lighting", text: "Large PA, moving heads and technicians.", category: "sound-lighting" },
      { title: "Crowd control", text: "Barriers and temporary fencing.", category: "infrastructure" },
      { title: "Power & toilets", text: "Generators, lighting towers and toilets.", category: "infrastructure" },
      { title: "Tents & gazebos", text: "VIP areas, vendor stalls and bars.", category: "tents-marquees" },
      { title: "Site transport", text: "Utility carts and crew shuttles.", category: "transport" },
    ],
    recommendedPackage: "full-planning",
    gallery: ["festivalConfetti", "concertSunset", "festivalColour", "purpleStage", "heartHands", "lasers"],
    faqs: [
      { q: "Can you supply a full festival site?", a: "Yes — stages, power, sanitation, fencing and tents from one supplier." },
      { q: "Do you help with safety plans?", a: "We provide equipment certificates and layouts to support your safety plan." },
      { q: "Do you work multi-day events?", a: "Yes, including overnight servicing of toilets and generators." },
      { q: "Can you build on open fields?", a: "Yes, we regularly build on farms and open land." },
      { q: "How early should festivals book?", a: "At least three months ahead for large festivals." },
    ],
  },
  {
    slug: "conferences",
    name: "Conferences & Exhibitions",
    navLabel: "Conferences & Exhibitions",
    icon: "mic",
    image: "conferenceStage",
    heroTitle: `Conference & Exhibition Hire in ${c}`,
    metaTitle: `Conference & Exhibition Hire in ${c}`,
    metaDescription: `Conference and exhibition hire in ${c}: stages, LED screens, PA, lecterns, seating, cocktail tables and expo infrastructure.`,
    blurb: "Stages, AV, seating and exhibition infrastructure.",
    intro:
      "Conferences succeed when every speaker is seen and heard. We supply staging, AV and seating for theatre, classroom and banquet layouts — plus expo stand infrastructure.",
    provide: [
      { title: "Staging & lecterns", text: "Stages, skirting, steps and podiums.", category: "staging" },
      { title: "AV & sound", text: "PA, wireless mics, projectors and LED screens.", category: "sound-lighting" },
      { title: "Seating", text: "Theatre, classroom and banquet seating.", category: "furniture" },
      { title: "Refreshment stations", text: "Urns, crockery, glasses and linen.", category: "catering" },
      { title: "Expo infrastructure", text: "Gazebos, power and barriers.", category: "infrastructure" },
      { title: "Delegate transport", text: "Shuttles between hotels and venues.", category: "transport" },
    ],
    recommendedPackage: "equipment-setup",
    gallery: ["conferenceStage", "conferenceHall", "conferenceSpeaker", "expoCrowd", "seminar", "workshop"],
    faqs: [
      { q: "Can you provide a full AV team?", a: "Yes, sound, lighting and video technicians for the full conference." },
      { q: "Which seating layouts do you support?", a: "Theatre, classroom, cabaret, banquet and boardroom." },
      { q: "Do you supply tea stations?", a: "Yes, urns, cups, saucers and linen for refreshment stations." },
      { q: "Can you work over several days?", a: "Yes, with overnight security of equipment arranged with the venue." },
      { q: "Do you supply registration desks?", a: "Yes, trestle tables with skirting work perfectly for registration." },
    ],
  },
  {
    slug: "planning",
    name: "Event Planning & Management",
    navLabel: "Event Planning & Management",
    icon: "clipboard",
    image: "weddingDrapedHall",
    heroTitle: `Event Planning & Management in ${c}`,
    metaTitle: `Event Planner & Event Management in ${c}`,
    metaDescription: `Full event planning and management in ${c}: concept, budget, suppliers, styling, setup and on-the-day coordination by one team.`,
    blurb: "One team to plan, style and run your event from start to finish.",
    intro:
      "Hand over the stress. Our planners design your event, manage the budget, book every supplier and coordinate on the day — using our own stock wherever possible to keep costs down.",
    provide: [
      { title: "Concept & design", text: "Mood boards, floor plans and styling.", category: "decor" },
      { title: "Venue transformation", text: "Tents, flooring, draping and lighting.", category: "tents-marquees" },
      { title: "All equipment", text: "Furniture, tableware and entertainment from our own stock.", category: "furniture" },
      { title: "Production", text: "Stages, sound and lighting.", category: "staging" },
      { title: "Logistics", text: "Power, toilets, transport and timings.", category: "infrastructure" },
      { title: "On-the-day coordination", text: "A dedicated coordinator from setup to close.", category: "entertainment" },
    ],
    recommendedPackage: "full-planning",
    gallery: ["weddingDrapedHall", "ballroom", "weddingRoundTable", "galaHall", "weddingTentDance", "conferenceStage"],
    faqs: [
      { q: "How much does event planning cost?", a: "Planning is quoted per event based on size and scope. See our Full Event Planning package for a starting price." },
      { q: "Can you work within my budget?", a: "Yes. We'll tell you honestly what your budget can achieve and where to save." },
      { q: "Do you plan events outside our service areas?", a: "Yes, contact us for destination events." },
      { q: "Can I use my own suppliers?", a: "Of course. We'll coordinate with them alongside our own team." },
      { q: "How early should I involve a planner?", a: "As early as possible — ideally before you book a venue." },
    ],
  },
];

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}
