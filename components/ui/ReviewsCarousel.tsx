"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { reviews } from "@/data/reviews";
import { site } from "@/config/site";
import { Icon } from "./Icon";

/** Auto-sliding reviews; pauses on hover/focus. Placeholder slots are clearly labelled. */
export function ReviewsCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = reviews.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2) return;
    const t = setInterval(() => go(1), 5500);
    return () => clearInterval(t);
  }, [paused, go, n]);

  const r = reviews[i];

  return (
    <div
      className="relative mx-auto max-w-4xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Customer reviews"
    >
      <div className="relative min-h-[320px] rounded-[24px] border border-line bg-white px-7 py-12 text-center shadow-soft sm:px-16">
        <span className="absolute left-1/2 top-0 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold font-serif text-3xl text-ink">“</span>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.45 }} aria-live="polite">
            {r.placeholder && (
              <span className="mb-5 inline-block rounded-full border border-dashed border-gold px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Placeholder — add a real Google review
              </span>
            )}
            <div className="mb-5 flex justify-center gap-1 text-gold" aria-label={`${r.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, k) => (
                <Icon key={k} name="star" className={`h-5 w-5 ${k < r.rating ? "fill-gold" : ""}`} />
              ))}
            </div>
            <p className={`mx-auto max-w-2xl font-serif text-2xl leading-snug sm:text-[1.7rem] ${r.placeholder ? "italic text-muted" : "text-ink"}`}>{r.text}</p>
            <p className="mt-7 font-semibold text-ink">{r.name}</p>
            <p className="text-sm text-muted">
              {r.event}
              {r.date ? ` · ${r.date}` : ""}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-8 flex items-center justify-center gap-5">
        <button type="button" onClick={() => go(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white hover:border-gold" aria-label="Previous review">
          <Icon name="chevronLeft" className="h-4 w-4" />
        </button>
        <div className="flex gap-2">
          {reviews.map((_, k) => (
            <button key={k} type="button" onClick={() => setI(k)} aria-label={`Show review ${k + 1}`} aria-current={k === i} className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-gold" : "w-2 bg-line"}`} />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white hover:border-gold" aria-label="Next review">
          <Icon name="chevronRight" className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-8 text-center">
        <a href={site.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">
          See our Google reviews <Icon name="arrow" className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
