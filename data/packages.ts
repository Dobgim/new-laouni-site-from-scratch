/**
 * ============================================================
 *  PACKAGES, BOOKING TERMS & QUOTE SETTINGS.
 *  Prices are "from" prices in the site currency.
 * ============================================================
 */
export type Package = {
  id: string;
  name: string;
  fromPrice: number;
  priceNote: string;
  summary: string;
  includes: string[];
  popular?: boolean;
};

export const packages: Package[] = [
  {
    id: "equipment-only",
    name: "Equipment Only",
    fromPrice: 1500,
    priceNote: "minimum order",
    summary: "You choose the items, we deliver and collect. Perfect for home parties and DIY events.",
    includes: [
      "Any items from our full catalogue",
      "Delivery and collection in our service areas",
      "Clean, checked, premium stock",
      "Crockery and glassware returned unwashed",
      "WhatsApp support before and on the day",
    ],
  },
  {
    id: "equipment-setup",
    name: "Equipment + Setup",
    fromPrice: 4500,
    priceNote: "per event",
    summary: "Our crew sets up to your floor plan and clears everything afterwards.",
    includes: [
      "Everything in Equipment Only",
      "Setup crew to place furniture and tableware",
      "Tent, stage and lighting installation",
      "Floor plan drawn up for your venue",
      "Same-night or next-morning clear-away",
    ],
    popular: true,
  },
  {
    id: "decor-styling",
    name: "Décor & Styling",
    fromPrice: 12000,
    priceNote: "per event",
    summary: "A stylist designs your look and our team brings it to life.",
    includes: [
      "Everything in Equipment + Setup",
      "Consultation and mood board with a stylist",
      "Centrepieces, backdrops, draping and candles",
      "Venue walk-through before the event",
      "Styling installed and removed by our team",
    ],
  },
  {
    id: "full-planning",
    name: "Full Event Planning",
    fromPrice: 35000,
    priceNote: "per event",
    summary: "A dedicated planner manages everything from concept to clean-up.",
    includes: [
      "Everything in Décor & Styling",
      "Dedicated event planner",
      "Budget management and supplier bookings",
      "Run-sheet and timeline planning",
      "On-the-day event coordinator",
    ],
  },
];

export function getPackage(id: string) {
  return packages.find((p) => p.id === id);
}

/** Booking terms shown on /pricing and /terms-and-conditions */
export const bookingTerms = {
  depositPercent: 50,
  balanceDueDays: 7,
  minimumDeliveryOrder: 1500,
  terms: [
    { title: "Deposit", text: "A 50% deposit secures your date and stock. Bookings are only confirmed once the deposit is received." },
    { title: "Balance", text: "The balance is due 7 days before your event date. Orders placed within 7 days must be paid in full." },
    { title: "Breakages & losses", text: "Items are counted on collection. Broken, damaged or missing items are charged at replacement cost. Normal wear and tear is never charged." },
    { title: "Cancellation", text: "Cancel more than 30 days before your event and your deposit is moved to a new date within 12 months, or 50% is refunded. Cancellations within 30 days forfeit the deposit." },
    { title: "Minimum delivery order", text: "Delivery is available for orders of R1,500 and above (before delivery fees). Smaller orders can be collected from our warehouse." },
    { title: "Changes", text: "You can add items any time before your balance is paid, subject to availability. Reductions are accepted up to 14 days before the event." },
  ],
};

/** Quote builder settings */
export const quoteSettings = {
  /** Setup crew fee as a % of the equipment subtotal */
  setupPercent: 15,
  /** Minimum setup fee */
  setupMinimum: 850,
};
