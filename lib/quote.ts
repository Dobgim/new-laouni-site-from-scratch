import { site, money } from "@/config/site";
import { allProducts, getProduct, type Product } from "@/data/equipment";
import { getArea } from "@/data/areas";
import { quoteSettings } from "@/data/packages";

export type QuoteDetails = { name: string; phone: string; email: string; date: string; venue: string; notes: string };
export type QuoteState = { items: Record<string, number>; area: string; setup: boolean; details: QuoteDetails };

export const emptyDetails: QuoteDetails = { name: "", phone: "", email: "", date: "", venue: "", notes: "" };
export const emptyQuote: QuoteState = { items: {}, area: "", setup: false, details: emptyDetails };

export type QuoteLine = { product: Product; qty: number; total: number };

export function computeQuote(state: QuoteState) {
  const lines: QuoteLine[] = Object.entries(state.items)
    .map(([id, qty]) => {
      const product = getProduct(id);
      return product && qty > 0 ? { product, qty, total: product.price * qty } : null;
    })
    .filter((l): l is QuoteLine => l !== null);
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const area = state.area ? getArea(state.area) : undefined;
  const delivery = area && lines.length ? area.deliveryFee : 0;
  const setup = state.setup && lines.length ? Math.max(quoteSettings.setupMinimum, Math.round((subtotal * quoteSettings.setupPercent) / 100)) : 0;
  return { lines, subtotal, delivery, setup, total: subtotal + delivery + setup, area, count: lines.length };
}

/** Plain-text quote used for WhatsApp and email. */
export function quoteMessage(state: QuoteState) {
  const q = computeQuote(state);
  const d = state.details;
  const out: string[] = [];
  out.push(`Hi ${site.name}! I'd like a quote please.`, "");
  if (d.name) out.push(`Name: ${d.name}`);
  if (d.phone) out.push(`Phone/WhatsApp: ${d.phone}`);
  if (d.email) out.push(`Email: ${d.email}`);
  if (d.date) out.push(`Event date: ${d.date}`);
  if (d.venue) out.push(`Venue: ${d.venue}`);
  if (q.area) out.push(`Delivery area: ${q.area.name}`);
  out.push(`Setup crew: ${state.setup ? "Yes please" : "No"}`, "", "ITEMS:");
  q.lines.forEach((l) => out.push(`• ${l.qty} × ${l.product.name} (${money(l.product.price)} ${l.product.unit}) = ${money(l.total)}`));
  out.push("", `Equipment subtotal: ${money(q.subtotal)}`);
  if (q.delivery) out.push(`Delivery & collection: ${money(q.delivery)}`);
  if (q.setup) out.push(`Setup crew: ${money(q.setup)}`);
  out.push(`ESTIMATED TOTAL: ${money(q.total)}`);
  if (d.notes) out.push("", `Notes: ${d.notes}`);
  out.push("", "(Estimate from the website quote builder — please confirm availability and final price.)");
  return out.join("\n");
}

/* ---------------- Guest calculator ---------------- */
export type Layout = "round" | "banquet" | "cocktail";

export const layouts: { id: Layout; label: string; hint: string }[] = [
  { id: "round", label: "Round tables", hint: "10 guests per table" },
  { id: "banquet", label: "Banquet", hint: "8 guests per 1.8m table" },
  { id: "cocktail", label: "Cocktail", hint: "Standing, seats for 30%" },
];

export type Recommendation = { id: string; qty: number; why: string };

export function recommend(guests: number, layout: Layout) {
  const g = Math.max(1, Math.floor(guests));
  const spare = (n: number) => Math.ceil(n * 1.1);
  const recs: Recommendation[] = [];
  let m2 = 0;
  if (layout === "round") {
    const tables = Math.ceil(g / 10);
    recs.push({ id: "tiffany-chair-gold", qty: Math.ceil(g * 1.05), why: "One per guest + 5% spare" });
    recs.push({ id: "round-table-10", qty: tables, why: "10 guests per table" });
    recs.push({ id: "round-tablecloth", qty: tables, why: "One per table" });
    recs.push({ id: "dinner-plate", qty: spare(g), why: "One per guest + 10%" });
    recs.push({ id: "side-plate", qty: spare(g), why: "One per guest + 10%" });
    recs.push({ id: "cutlery-set", qty: spare(g), why: "One per guest + 10%" });
    recs.push({ id: "wine-glass", qty: spare(g), why: "One per guest + 10%" });
    recs.push({ id: "water-tumbler", qty: spare(g), why: "One per guest + 10%" });
    m2 = g * 1.5;
  } else if (layout === "banquet") {
    const tables = Math.ceil(g / 8);
    recs.push({ id: "tiffany-chair-gold", qty: Math.ceil(g * 1.05), why: "One per guest + 5% spare" });
    recs.push({ id: "trestle-table", qty: tables, why: "8 guests per table" });
    recs.push({ id: "trestle-tablecloth", qty: tables, why: "One per table" });
    recs.push({ id: "dinner-plate", qty: spare(g), why: "One per guest + 10%" });
    recs.push({ id: "side-plate", qty: spare(g), why: "One per guest + 10%" });
    recs.push({ id: "cutlery-set", qty: spare(g), why: "One per guest + 10%" });
    recs.push({ id: "wine-glass", qty: spare(g), why: "One per guest + 10%" });
    recs.push({ id: "water-tumbler", qty: spare(g), why: "One per guest + 10%" });
    m2 = g * 1.2;
  } else {
    recs.push({ id: "cocktail-table", qty: Math.ceil(g / 6), why: "One per 6 guests" });
    recs.push({ id: "bar-stool", qty: Math.ceil(g * 0.3), why: "Seats for 30% of guests" });
    recs.push({ id: "side-plate", qty: spare(g), why: "For canapés, + 10%" });
    recs.push({ id: "cutlery-set", qty: spare(g), why: "One per guest + 10%" });
    recs.push({ id: "wine-glass", qty: g * 2, why: "Two per guest — glasses get put down" });
    recs.push({ id: "water-tumbler", qty: g, why: "One per guest" });
    m2 = g * 0.8;
  }
  // Tent: smallest single tent that fits, otherwise multiples of the biggest
  const tents = allProducts.filter((p) => p.areaM2 && p.areaM2 >= 100).sort((a, b) => a.areaM2! - b.areaM2!);
  const fit = tents.find((t) => t.areaM2! >= m2);
  if (fit) recs.push({ id: fit.id, qty: 1, why: `Needs about ${Math.round(m2)} m²` });
  else {
    const big = tents[tents.length - 1];
    recs.push({ id: big.id, qty: Math.ceil(m2 / big.areaM2!), why: `Needs about ${Math.round(m2)} m²` });
  }
  return { recs, m2: Math.round(m2) };
}
