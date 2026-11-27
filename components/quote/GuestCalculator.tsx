"use client";

import { useMemo, useState } from "react";
import { money } from "@/config/site";
import { getProduct } from "@/data/equipment";
import { layouts, recommend, type Layout } from "@/lib/quote";
import { Icon } from "@/components/ui/Icon";
import { useQuote } from "./QuoteProvider";

export function GuestCalculator() {
  const [guests, setGuests] = useState(150);
  const [layout, setLayout] = useState<Layout>("round");
  const { addMany } = useQuote();
  const [added, setAdded] = useState(false);

  const { recs, m2 } = useMemo(() => recommend(guests || 1, layout), [guests, layout]);
  const rows = recs.map((r) => ({ ...r, product: getProduct(r.id)! })).filter((r) => r.product);
  const est = rows.reduce((s, r) => s + r.product.price * r.qty, 0);

  return (
    <div className="grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-14">
      <div className="space-y-8">
        <label className="block">
          <span className="label">Number of guests</span>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={10}
              max={600}
              step={5}
              value={Math.min(600, guests)}
              onChange={(e) => (setGuests(+e.target.value), setAdded(false))}
              className="w-full accent-[#C9A24D]"
              aria-label="Guests slider"
            />
            <input
              type="number"
              min={1}
              max={5000}
              value={guests}
              onChange={(e) => (setGuests(Math.max(0, Math.min(5000, parseInt(e.target.value, 10) || 0))), setAdded(false))}
              className="input w-24 text-center font-semibold"
              aria-label="Number of guests"
            />
          </div>
        </label>
        <fieldset>
          <legend className="label">Layout</legend>
          <div className="grid gap-3">
            {layouts.map((l) => (
              <label key={l.id} className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition-colors ${layout === l.id ? "border-gold bg-white shadow-soft" : "border-line bg-white/60 hover:border-gold"}`}>
                <input type="radio" name="layout" value={l.id} checked={layout === l.id} onChange={() => (setLayout(l.id), setAdded(false))} className="accent-[#C9A24D]" />
                <span>
                  <span className="block font-semibold">{l.label}</span>
                  <span className="block text-sm text-muted">{l.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="rounded-[24px] bg-white p-6 shadow-soft sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="text-sm text-muted">Recommended for</p>
            <p className="font-serif text-3xl">
              {guests || 0} guests · {layouts.find((l) => l.id === layout)?.label}
            </p>
          </div>
          <p className="rounded-full bg-ivory px-4 py-2 text-sm">
            Tent space needed: <strong>{m2} m²</strong>
          </p>
        </div>
        <ul className="divide-y divide-line">
          {rows.map((r) => (
            <li key={r.id} className="flex items-center justify-between gap-4 py-3.5">
              <div className="min-w-0">
                <p className="font-medium">{r.product.name}</p>
                <p className="text-xs text-muted">{r.why}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-semibold text-gold-dark">× {r.qty}</p>
                <p className="text-xs text-muted">{money(r.product.price * r.qty)}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Estimated <span className="font-serif text-2xl text-ink">{money(est)}</span>
          </p>
          <button
            type="button"
            disabled={!guests}
            onClick={() => {
              addMany(rows.map((r) => ({ id: r.id, qty: r.qty })));
              setAdded(true);
            }}
            className="btn btn-gold disabled:opacity-50"
          >
            {added ? (
              <>
                <Icon name="check" className="h-4 w-4" /> Added — add again?
              </>
            ) : (
              <>
                <Icon name="plus" className="h-4 w-4" /> Add all to quote
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
