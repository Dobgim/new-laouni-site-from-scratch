/**
 * ============================================================
 *  FAQ PAGE — questions grouped by topic.
 * ============================================================
 */
import type { QA } from "./equipment";

export const faqGroups: { topic: string; items: QA[] }[] = [
  {
    topic: "Booking",
    items: [
      { q: "How do I book?", a: "Build your quote on our Get a Quote page and send it via WhatsApp or email. We confirm availability, send a formal quote, and your booking is secured once the deposit is paid." },
      { q: "How far in advance should I book?", a: "For weddings and peak-season weekends (September–April), book 3–6 months ahead. Smaller parties can often be booked two weeks before." },
      { q: "Can I change my order after booking?", a: "Yes. You can add items any time before your balance is paid, subject to stock. Reductions are accepted up to 14 days before your event." },
      { q: "Can I visit your showroom?", a: "Yes, book an appointment to see chairs, linen, décor and tableware at our warehouse." },
    ],
  },
  {
    topic: "Delivery",
    items: [
      { q: "Where do you deliver?", a: "We deliver across all of our service areas. See the Service Areas page for suburbs and delivery fees. Other areas are quoted on request." },
      { q: "Is there a minimum order for delivery?", a: "Yes. Delivery is available for orders of R1,500 and above before delivery fees. Smaller orders can be collected." },
      { q: "When do you deliver and collect?", a: "Usually the day before or the morning of your event, and we collect the day after. Exact times are confirmed a few days before." },
      { q: "Do I need to be there for delivery?", a: "Someone must be on site to receive and count the items, and again at collection." },
    ],
  },
  {
    topic: "Payment",
    items: [
      { q: "How much is the deposit?", a: "A 50% deposit secures your booking. The balance is due 7 days before the event." },
      { q: "How can I pay?", a: "By EFT or card payment link. We'll send our banking details with your formal quote." },
      { q: "Are your prices final?", a: "Website prices are 'from' prices. Your formal quote confirms final pricing for your date, venue and setup needs." },
    ],
  },
  {
    topic: "Damage & losses",
    items: [
      { q: "What if something breaks?", a: "Broken, damaged or missing items are charged at replacement cost after counting. Normal wear and tear is never charged." },
      { q: "Do I need to wash crockery and glasses?", a: "No. Scrape off food and pack items back into their crates. We wash everything." },
      { q: "What if items get rained on?", a: "Furniture and linen must be kept under cover. Water damage to linen or upholstery is charged as damage." },
    ],
  },
  {
    topic: "Setup",
    items: [
      { q: "Do you set up the equipment?", a: "Yes. Choose our Equipment + Setup package or tick 'include setup' in the quote builder. Tents, stages and large lighting are always installed by our crew." },
      { q: "How long does setup take?", a: "Most events take 2–5 hours. Large marquees and stages are often built the day before." },
      { q: "Do you need power at the venue?", a: "Sound, lighting and some entertainment need power. If your venue has none, hire one of our generators." },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.items);
