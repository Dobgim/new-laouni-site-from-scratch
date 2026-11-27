"use client";

import { useMemo, useState } from "react";
import { faqGroups } from "@/data/faqs";
import { FaqAccordion } from "./Faq";
import { Icon } from "./Icon";

export function FaqSearch() {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("All");
  const groups = useMemo(() => {
    const s = q.trim().toLowerCase();
    return faqGroups
      .filter((g) => topic === "All" || g.topic === topic)
      .map((g) => ({ ...g, items: g.items.filter((f) => !s || `${f.q} ${f.a}`.toLowerCase().includes(s)) }))
      .filter((g) => g.items.length);
  }, [q, topic]);

  return (
    <div className="mx-auto max-w-4xl">
      <label className="relative block">
        <span className="sr-only">Search FAQs</span>
        <Icon name="search" className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions — e.g. deposit, delivery, breakages" className="input rounded-full py-4 pl-14 text-lg shadow-soft" />
      </label>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {["All", ...faqGroups.map((g) => g.topic)].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            aria-pressed={topic === t}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${topic === t ? "border-gold bg-gold text-ink" : "border-line bg-white hover:border-gold"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-14 space-y-14">
        {groups.length === 0 && <p className="text-center text-muted">No questions match “{q}”. Try another word, or WhatsApp us — we&apos;re happy to help.</p>}
        {groups.map((g) => (
          <div key={g.topic + q}>
            <h2 className="mb-4 text-3xl">{g.topic}</h2>
            <FaqAccordion items={g.items} defaultOpen={q ? 0 : null} />
          </div>
        ))}
      </div>
    </div>
  );
}
