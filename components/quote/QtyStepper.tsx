"use client";

import { Icon } from "@/components/ui/Icon";

export function QtyStepper({ value, onChange, label, size = "md" }: { value: number; onChange: (n: number) => void; label: string; size?: "sm" | "md" }) {
  const h = size === "sm" ? "h-9" : "h-11";
  const w = size === "sm" ? "w-9" : "w-11";
  return (
    <div className={`inline-flex items-center rounded-full border border-line bg-white ${h}`}>
      <button type="button" onClick={() => onChange(value - 1)} className={`flex ${h} ${w} items-center justify-center rounded-full text-ink hover:text-gold-dark`} aria-label={`Decrease ${label}`}>
        <Icon name="minus" className="h-4 w-4" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value, 10) || 0)}
        className="w-12 bg-transparent text-center text-sm font-semibold [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
        aria-label={`${label} quantity`}
      />
      <button type="button" onClick={() => onChange(value + 1)} className={`flex ${h} ${w} items-center justify-center rounded-full text-ink hover:text-gold-dark`} aria-label={`Increase ${label}`}>
        <Icon name="plus" className="h-4 w-4" />
      </button>
    </div>
  );
}
