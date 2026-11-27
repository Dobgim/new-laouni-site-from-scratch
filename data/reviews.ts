/**
 * ============================================================
 *  REVIEWS — paste your REAL Google reviews here.
 *
 *  Only use genuine reviews, word for word, with the reviewer's
 *  permission. While `placeholder: true` is set, the site shows a
 *  clearly marked "Your Google review here" card instead.
 *
 *  Example real entry:
 *  { name: "Thandi M.", event: "Wedding, Muldersdrift", rating: 5,
 *    text: "…their exact review text…", date: "March 2026" },
 * ============================================================
 */
export type Review = {
  name: string;
  event: string;
  rating: number;
  text: string;
  date?: string;
  placeholder?: boolean;
};

export const reviews: Review[] = [
  { placeholder: true, name: "Google review slot 1", event: "Add the event type", rating: 5, text: "Paste a real Google review here in data/reviews.ts." },
  { placeholder: true, name: "Google review slot 2", event: "Add the event type", rating: 5, text: "Paste a real Google review here in data/reviews.ts." },
  { placeholder: true, name: "Google review slot 3", event: "Add the event type", rating: 5, text: "Paste a real Google review here in data/reviews.ts." },
  { placeholder: true, name: "Google review slot 4", event: "Add the event type", rating: 5, text: "Paste a real Google review here in data/reviews.ts." },
  { placeholder: true, name: "Google review slot 5", event: "Add the event type", rating: 5, text: "Paste a real Google review here in data/reviews.ts." },
];
