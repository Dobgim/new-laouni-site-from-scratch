/**
 * ============================================================
 *  SERVICE AREAS — one page each at /service-areas/[slug].
 *  `deliveryFee` is used by the quote builder (one way covers
 *  delivery AND collection). Add or remove areas freely.
 * ============================================================
 */
import type { ImageKey } from "@/config/images";
import type { QA } from "./equipment";

export type Area = {
  slug: string;
  name: string;
  image: ImageKey;
  deliveryFee: number;
  leadTime: string;
  intro: string;
  suburbs: string[];
  popular: string[]; // product IDs
  faqs: QA[];
};

const commonFaqs = (name: string, fee: string): QA[] => [
  { q: `How much is delivery to ${name}?`, a: `Delivery and collection to ${name} costs from ${fee} for orders above our minimum delivery order. Large tents and staging may need an extra crew fee.` },
  { q: `Do you deliver to ${name} on weekends?`, a: "Yes. Weekend delivery and collection are standard for events." },
  { q: `How early should I book for an event in ${name}?`, a: "For weddings and peak-season weekends, book 3–6 months ahead. For smaller parties, two weeks is usually enough." },
];

export const areas: Area[] = [
  {
    slug: "johannesburg",
    name: "Johannesburg",
    image: "galaHall",
    deliveryFee: 450,
    leadTime: "Same-week delivery often available",
    intro: "Our home base. We deliver daily across Johannesburg — from CBD venues to garden parties in the northern and southern suburbs.",
    suburbs: ["Johannesburg CBD", "Rosebank", "Parktown", "Melville", "Northcliff", "Bryanston", "Randburg", "Fourways", "Linden", "Greenside", "Houghton", "Bedfordview"],
    popular: ["tiffany-chair-gold", "round-table-10", "stretch-tent-10x15", "fairy-lights", "photo-booth"],
    faqs: commonFaqs("Johannesburg", "R450"),
  },
  {
    slug: "sandton",
    name: "Sandton",
    image: "networking",
    deliveryFee: 450,
    leadTime: "Same-week delivery often available",
    intro: "Corporate launches, rooftop functions and estate weddings in Sandton — delivered on time with discreet, uniformed crews.",
    suburbs: ["Sandton CBD", "Morningside", "Sandhurst", "Illovo", "Rivonia", "Sunninghill", "Paulshof", "Hyde Park", "Benmore", "Wendywood"],
    popular: ["cocktail-table", "lounge-set", "pa-small", "uplighter", "led-screen"],
    faqs: commonFaqs("Sandton", "R450"),
  },
  {
    slug: "pretoria",
    name: "Pretoria",
    image: "weddingGazebo",
    deliveryFee: 850,
    leadTime: "Book at least 1 week ahead",
    intro: "From Pretoria East wedding venues to embassy functions in Brooklyn, we cover the capital with full delivery and setup.",
    suburbs: ["Pretoria CBD", "Hatfield", "Brooklyn", "Waterkloof", "Menlyn", "Faerie Glen", "Garsfontein", "Montana", "Lynnwood", "Silver Lakes"],
    popular: ["stretch-tent-15x20", "tiffany-chair-white", "round-tablecloth", "centrepiece-floral", "luxury-toilet"],
    faqs: commonFaqs("Pretoria", "R850"),
  },
  {
    slug: "centurion",
    name: "Centurion",
    image: "golfHole",
    deliveryFee: 700,
    leadTime: "Book at least 1 week ahead",
    intro: "Golf estates, wedding venues and family celebrations across Centurion, with easy access from our warehouse.",
    suburbs: ["Centurion CBD", "Irene", "Eldoraigne", "Highveld", "Midstream", "Rooihuiskraal", "Lyttelton", "Zwartkop", "Copperleaf", "Raslouw"],
    popular: ["golf-cart-4", "gazebo-3x3", "pa-small", "trestle-table", "patio-heater"],
    faqs: commonFaqs("Centurion", "R700"),
  },
  {
    slug: "midrand",
    name: "Midrand",
    image: "conferenceHall",
    deliveryFee: 600,
    leadTime: "Same-week delivery often available",
    intro: "Conference centres, estates and corporate parks in Midrand — we're a short drive away for fast setup and strike.",
    suburbs: ["Halfway House", "Waterfall", "Kyalami", "Carlswald", "Noordwyk", "Vorna Valley", "Blue Hills", "Glen Austin", "Country View"],
    popular: ["stage-deck", "projector-screen", "wireless-mic", "cocktail-table", "urn-20l"],
    faqs: commonFaqs("Midrand", "R600"),
  },
  {
    slug: "east-rand",
    name: "East Rand",
    image: "partyStringLights",
    deliveryFee: 650,
    leadTime: "Book at least 1 week ahead",
    intro: "Parties, weddings and corporate days across the East Rand, delivered by crews who know the area.",
    suburbs: ["Boksburg", "Benoni", "Kempton Park", "Germiston", "Edenvale", "Springs", "Brakpan", "Alberton", "Modderfontein"],
    popular: ["jumping-castle", "trestle-table", "festoon-lights", "chemical-toilet", "dance-floor"],
    faqs: commonFaqs("the East Rand", "R650"),
  },
  {
    slug: "west-rand",
    name: "West Rand",
    image: "weddingTentDance",
    deliveryFee: 650,
    leadTime: "Book at least 1 week ahead",
    intro: "Country weddings, farm parties and family celebrations across the West Rand and Muldersdrift venues.",
    suburbs: ["Roodepoort", "Krugersdorp", "Muldersdrift", "Randfontein", "Constantia Kloof", "Florida", "Honeydew", "Ruimsig"],
    popular: ["stretch-tent-10x15", "fairy-canopy", "tiffany-chair-gold", "generator-20", "patio-heater"],
    faqs: commonFaqs("the West Rand", "R650"),
  },
  {
    slug: "soweto",
    name: "Soweto",
    image: "partyDinner",
    deliveryFee: 500,
    leadTime: "Same-week delivery often available",
    intro: "Weddings, unveilings, birthdays and community celebrations across Soweto, with tents and full setup available.",
    suburbs: ["Orlando", "Diepkloof", "Pimville", "Meadowlands", "Dobsonville", "Protea Glen", "Jabulani", "Mofolo", "Zola"],
    popular: ["stretch-tent-15x20", "wimbledon-chair", "round-table-10", "chafing-dish", "pa-small"],
    faqs: commonFaqs("Soweto", "R500"),
  },
];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}
