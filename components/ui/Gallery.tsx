"use client";

import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { images } from "@/config/images";
import { galleryFilters, type GalleryFilter, type GalleryItem } from "@/data/gallery";
import { Icon } from "./Icon";

/** Masonry grid + fullscreen lightbox (keyboard arrows, swipe, Esc). Set `filters` to show category tabs. */
export function Gallery({ items, filters = false, columns = "columns-2 lg:columns-3" }: { items: GalleryItem[]; filters?: boolean; columns?: string }) {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [open, setOpen] = useState<number | null>(null);
  const shown = filter === "All" ? items : items.filter((g) => g.category === filter);

  const go = useCallback((d: number) => setOpen((v) => (v === null ? v : (v + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  const current = open !== null ? shown[open] : null;

  return (
    <>
      {filters && (
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter gallery">
          {galleryFilters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${filter === f ? "border-gold bg-gold text-ink" : "border-line bg-white hover:border-gold"}`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <motion.div layout className={`${columns} gap-4 [&>*]:mb-4`}>
        <AnimatePresence mode="popLayout">
          {shown.map((g, k) => {
            const img = images[g.image];
            return (
              <motion.button
                layout
                key={g.image + g.category}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: Math.min(k * 0.04, 0.4) }}
                onClick={() => setOpen(k)}
                className={`group relative block w-full break-inside-avoid overflow-hidden rounded-[16px] ${g.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
                aria-label={`Open photo: ${g.caption}`}
              >
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 33vw, 50vw" className="zoom-img object-cover" />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="text-sm text-white">{g.caption}</span>
                </span>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            onClick={() => setOpen(null)}
          >
            <button type="button" className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white" aria-label="Close" onClick={() => setOpen(null)}>
              <Icon name="x" />
            </button>
            <button
              type="button"
              className="absolute left-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white sm:flex"
              aria-label="Previous photo"
              onClick={(e) => (e.stopPropagation(), go(-1))}
            >
              <Icon name="chevronLeft" />
            </button>
            <button
              type="button"
              className="absolute right-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white sm:flex"
              aria-label="Next photo"
              onClick={(e) => (e.stopPropagation(), go(1))}
            >
              <Icon name="chevronRight" />
            </button>
            <AnimatePresence mode="wait">
              <motion.figure
                key={open}
                className="relative h-[75vh] w-[92vw] max-w-6xl cursor-grab active:cursor-grabbing"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={onDragEnd}
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={images[current.image].src} alt={images[current.image].alt} fill sizes="92vw" className="pointer-events-none object-contain" />
                <figcaption className="absolute -bottom-12 left-0 right-0 text-center text-sm text-white/75">
                  {current.caption} · {open + 1} / {shown.length}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
