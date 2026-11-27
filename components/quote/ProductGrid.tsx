"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { images } from "@/config/images";
import { money } from "@/config/site";
import type { Product } from "@/data/equipment";
import { Icon } from "@/components/ui/Icon";
import { useQuote } from "./QuoteProvider";
import { QtyStepper } from "./QtyStepper";

type Sort = "featured" | "low" | "high" | "name";

export function ProductGrid({ products, categoryName }: { products: Product[]; categoryName: string }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const [maxPrice, setMaxPrice] = useState<"all" | "100" | "1000" | "1000+">("all");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = products.filter((p) => !q || `${p.name} ${p.description}`.toLowerCase().includes(q));
    if (maxPrice === "100") out = out.filter((p) => p.price <= 100);
    if (maxPrice === "1000") out = out.filter((p) => p.price > 100 && p.price <= 1000);
    if (maxPrice === "1000+") out = out.filter((p) => p.price > 1000);
    if (sort === "low") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "high") out = [...out].sort((a, b) => b.price - a.price);
    if (sort === "name") out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [products, query, sort, maxPrice]);

  const priceFilters: { id: typeof maxPrice; label: string }[] = [
    { id: "all", label: "All prices" },
    { id: "100", label: `Up to ${money(100)}` },
    { id: "1000", label: `${money(100)} – ${money(1000)}` },
    { id: "1000+", label: `${money(1000)}+` },
  ];

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block w-full lg:max-w-sm">
          <span className="sr-only">Search {categoryName}</span>
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${categoryName.toLowerCase()}…`} className="input rounded-full pl-12" />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          {priceFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setMaxPrice(f.id)}
              aria-pressed={maxPrice === f.id}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${maxPrice === f.id ? "border-gold bg-gold text-ink" : "border-line bg-white hover:border-gold"}`}
            >
              {f.label}
            </button>
          ))}
          <label className="ml-auto lg:ml-2">
            <span className="sr-only">Sort products</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input w-auto rounded-full py-2 text-sm">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="name">Name A–Z</option>
            </select>
          </label>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="rounded-[20px] border border-dashed border-line py-16 text-center text-muted">No items match your search. Try another word or clear the filters.</p>
      ) : (
        <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
                <ProductCard p={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const { qtyOf, add, setQty, ready } = useQuote();
  const qty = ready ? qtyOf(p.id) : 0;
  const img = images[p.image];
  return (
    <article className="card group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={img.src} alt={`${p.name} for hire`} fill sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="zoom-img object-cover" />
        {qty > 0 && <span className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">{qty} in quote</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-sans text-lg font-semibold text-ink">{p.name}</h3>
        <p className="mt-1.5 text-sm text-muted">{p.description}</p>
        <p className="mt-4 text-sm text-muted">
          From <span className="font-serif text-2xl text-ink">{money(p.price)}</span> / {p.unit.replace(/^per /, "")}
        </p>
        <div className="mt-auto pt-5">
          {qty > 0 ? (
            <div className="flex items-center justify-between gap-3">
              <QtyStepper value={qty} onChange={(n) => setQty(p.id, n)} label={p.name} />
              <button type="button" onClick={() => setQty(p.id, 0)} className="text-xs text-muted underline hover:text-ink">
                Remove
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => add(p.id, 1)} className="btn btn-gold btn-sm w-full">
              <Icon name="plus" className="h-4 w-4" /> Add to quote
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
