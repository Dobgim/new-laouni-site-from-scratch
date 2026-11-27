"use client";

import { useState } from "react";
import { site, money, whatsappLink } from "@/config/site";
import { quoteMessage } from "@/lib/quote";
import { Icon } from "@/components/ui/Icon";
import { useQuote } from "./QuoteProvider";

export function QuoteSendForm() {
  const { state, setDetails, lines, total } = useQuote();
  const d = state.details;
  const [error, setError] = useState<string | null>(null);

  const validate = () => {
    if (!lines.length) return "Add at least one item to your quote first.";
    if (!d.name.trim()) return "Please enter your name.";
    if (!d.phone.trim()) return "Please enter your phone or WhatsApp number.";
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) return "Please check your email address.";
    return null;
  };

  const send = (via: "whatsapp" | "email") => {
    const err = validate();
    setError(err);
    if (err) return;
    const msg = quoteMessage(state);
    if (via === "whatsapp") {
      window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    } else {
      const subject = `Quote request${d.date ? ` — ${d.date}` : ""}${d.name ? ` — ${d.name}` : ""}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
    }
  };

  const field = (key: keyof typeof d, label: string, type = "text", props: Record<string, unknown> = {}) => (
    <label className="block">
      <span className="label">{label}</span>
      <input type={type} value={d[key]} onChange={(e) => setDetails({ [key]: e.target.value })} className="input" {...props} />
    </label>
  );

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        send("whatsapp");
      }}
      noValidate
    >
      {field("name", "Your name *", "text", { autoComplete: "name", required: true })}
      {field("phone", "Phone / WhatsApp *", "tel", { autoComplete: "tel", required: true })}
      {field("email", "Email", "email", { autoComplete: "email" })}
      {field("date", "Event date", "date")}
      <div className="sm:col-span-2">{field("venue", "Venue / address", "text", { placeholder: "e.g. Garden wedding, Muldersdrift" })}</div>
      <label className="block sm:col-span-2">
        <span className="label">Anything else?</span>
        <textarea value={d.notes} onChange={(e) => setDetails({ notes: e.target.value })} rows={3} className="input" placeholder="Times, access, colour theme, questions…" />
      </label>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-gold">
          <Icon name="whatsapp" className="h-4 w-4" /> Send my quote on WhatsApp
        </button>
        <button type="button" onClick={() => send("email")} className="btn btn-outline-dark">
          <Icon name="mail" className="h-4 w-4" /> Send by email
        </button>
        <p className="text-sm text-muted sm:ml-auto">
          {lines.length} items · est. <strong className="text-ink">{money(total)}</strong>
        </p>
      </div>
      <p className="text-xs text-muted sm:col-span-2">
        WhatsApp opens with your full item list pre-filled — just press send. Email opens your mail app. Your details are only used to reply to your quote.
      </p>
    </form>
  );
}
