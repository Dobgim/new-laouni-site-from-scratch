"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { images } from "@/config/images";
import { money } from "@/config/site";
import { categories, allProducts } from "@/data/equipment";
import { areas } from "@/data/areas";
import { quoteSettings } from "@/data/packages";
import { Icon } from "@/components/ui/Icon";
import { useQuote } from "./QuoteProvider";
import { QtyStepper } from "./QtyStepper";

export function QuoteBuilder() {
  const [tab, setTab] = useState<string>(categories[0].slug);
  const [query, setQuery] = useState("");
  const { qtyOf, setQty } = useQuote();

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) return allProducts.filter((p) => `${p.name} ${p.description}`.toLowerCase().includes(q));
    return categories.find((c) => c.slug === tab)?.items ?? [];
  }, [tab, query]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-12">
      {/* Browse */}
      <div className="min-w-0">
        <label className="relative mb-5 block">
          <span className="sr-only">Search all items</span>
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search all items (e.g. chairs, tent, glasses)…" className="input rounded-full pl-12" />
        </label>
        {!query && (
          <div className="-mx-4 mb-6 overflow-x-auto px-4 pb-2 [scrollbar-width:none]" role="tablist" aria-label="Equipment categories">
            <div className="flex gap-2">
              {categories.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  role="tab"
                  aria-selected={tab === c.slug}
                  onClick={() => setTab(c.slug)}
                  className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors ${
                    tab === c.slug ? "border-gold bg-gold text-ink" : "border-line bg-white hover:border-gold"
                  }`}
                >
                  <Icon name={c.icon} className="h-4 w-4" /> {c.navLabel}
                </button>
              ))}
            </div>
          </div>
        )}
        {query && (
          <p className="mb-4 text-sm text-muted">
            {list.length} result{list.length === 1 ? "" : "s"} for “{query}” ·{" "}
            <button type="button" className="underline" onClick={() => setQuery("")}>
              clear
            </button>
          </p>
        )}
        <ul className="divide-y divide-line overflow-hidden rounded-[20px] border border-line bg-white">
          {list.map((p) => {
            const q = qtyOf(p.id);
            return (
              <li key={p.id} className={`flex items-center gap-4 p-4 transition-colors sm:p-5 ${q ? "bg-ivory" : ""}`}>
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-20">
                  <Image src={images[p.image].src} alt={`${p.name} for hire`} fill sizes="80px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-snug text-ink">{p.name}</p>
                  <p className="hidden text-sm text-muted sm:block">{p.description}</p>
                  <p className="mt-0.5 text-sm text-gold-dark">
                    {money(p.price)} <span className="text-muted">{p.unit}</span>
                  </p>
                </div>
                <div className="shrink-0">
                  {q ? (
                    <QtyStepper value={q} onChange={(n) => setQty(p.id, n)} label={p.name} size="sm" />
                  ) : (
                    <button type="button" onClick={() => setQty(p.id, 1)} className="btn btn-gold btn-sm !px-4" aria-label={`Add ${p.name} to quote`}>
                      <Icon name="plus" className="h-4 w-4" /> <span className="hidden sm:inline">Add</span>
                    </button>
                  )}
                </div>
              </li>
            );
          })}
          {list.length === 0 && <li className="p-10 text-center text-muted">No items found.</li>}
        </ul>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-28 lg:self-start" id="summary">
        <QuoteSummary />
      </aside>
    </div>
  );
}

export function QuoteSummary() {
  const { lines, subtotal, delivery, setup, total, state, setArea, setSetup, setQty, clear, count } = useQuote();
  return (
    <div className="overflow-hidden rounded-[24px] bg-white shadow-lift ring-1 ring-line">
      <div className="flex items-center justify-between bg-night px-6 py-5 text-white">
        <h2 className="text-2xl">Your Quote</h2>
        <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">
          {count} {count === 1 ? "item" : "items"}
        </span>
      </div>
      <div className="max-h-[38vh] overflow-y-auto px-6">
        {lines.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted">Your quote is empty. Add items from the list or use the guest calculator below.</p>
        ) : (
          <ul className="divide-y divide-line">
            <AnimatePresence initial={false}>
              {lines.map((l) => (
                <motion.li key={l.product.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="flex items-start justify-between gap-3 py-3.5">
                    <div className="min-w-0">
                      <p className="text-sm font-medium leading-snug">{l.product.name}</p>
                      <p className="text-xs text-muted">
                        {l.qty} × {money(l.product.price)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-sm font-semibold">{money(l.total)}</span>
                      <button type="button" onClick={() => setQty(l.product.id, 0)} className="flex h-7 w-7 items-center justify-center rounded-full text-muted hover:bg-ivory hover:text-ink" aria-label={`Remove ${l.product.name}`}>
                        <Icon name="x" className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>
      <div className="space-y-4 border-t border-line bg-ivory px-6 py-5">
        <label className="block">
          <span className="label">Delivery area</span>
          <select value={state.area} onChange={(e) => setArea(e.target.value)} className="input py-2.5 text-sm">
            <option value="">Select area (or collect yourself)</option>
            {areas.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.name} — {money(a.deliveryFee)}
              </option>
            ))}
          </select>
        </label>
        <label className="flex cursor-pointer items-center justify-between gap-4">
          <span>
            <span className="block text-sm font-semibold">Include setup crew</span>
            <span className="block text-xs text-muted">
              {quoteSettings.setupPercent}% of equipment, min {money(quoteSettings.setupMinimum)}
            </span>
          </span>
          <span className="relative inline-flex">
            <input type="checkbox" className="peer sr-only" checked={state.setup} onChange={(e) => setSetup(e.target.checked)} />
            <span className="h-7 w-12 rounded-full bg-line transition-colors peer-checked:bg-gold peer-focus-visible:ring-2 peer-focus-visible:ring-gold" />
            <span className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
          </span>
        </label>
        <dl className="space-y-1.5 border-t border-line pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Equipment</dt>
            <dd>{money(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Delivery & collection</dt>
            <dd>{state.area ? money(delivery) : "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Setup crew</dt>
            <dd>{state.setup ? money(setup) : "—"}</dd>
          </div>
          <div className="flex items-baseline justify-between pt-3">
            <dt className="font-semibold">Estimated total</dt>
            <dd className="font-serif text-3xl text-gold-dark">{money(total)}</dd>
          </div>
        </dl>
        <a href="#send" className="btn btn-gold w-full">
          Send my quote <Icon name="arrow" className="h-4 w-4" />
        </a>
        <div className="flex items-center justify-between text-xs text-muted">
          <span>Estimate only · saved on this device</span>
          {lines.length > 0 && (
            <button type="button" onClick={clear} className="underline hover:text-ink">
              Clear all
            </button>
          )}
        </div>
        <p className="text-xs text-muted">
          See <Link href="/pricing" className="underline">booking terms</Link> for deposit and delivery minimums.
        </p>
      </div>
    </div>
  );
}
