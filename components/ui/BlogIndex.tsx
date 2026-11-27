"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { blogCategories, type Post } from "@/data/blog";
import { BlogCard } from "./Cards";

export function BlogIndex({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState<string>("All");
  const shown = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  return (
    <>
      <div className="mb-12 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Blog categories">
        {["All", ...blogCategories].map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${cat === c ? "border-gold bg-gold text-ink" : "border-line bg-white hover:border-gold"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4 }}>
              <BlogCard post={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
