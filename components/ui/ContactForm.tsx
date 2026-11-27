"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/config/site";
import { Icon } from "./Icon";

/**
 * Contact form without a backend: it opens WhatsApp or the visitor's email app
 * with the message pre-filled. (Connect a form service later if you prefer.)
 */
export function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", email: "", message: "" });
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const body = () => `Hi ${site.name},\n\n${f.message}\n\nName: ${f.name}\nPhone: ${f.phone}${f.email ? `\nEmail: ${f.email}` : ""}`;
  const check = () => {
    const err = !f.name.trim() ? "Please enter your name." : !f.message.trim() ? "Please write a short message." : !f.phone.trim() && !f.email.trim() ? "Please give a phone number or email so we can reply." : null;
    setError(err);
    return !err;
  };

  return (
    <form
      noValidate
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (check()) window.open(whatsappLink(body()), "_blank", "noopener,noreferrer");
      }}
    >
      <label className="block">
        <span className="label">Name *</span>
        <input className="input" value={f.name} onChange={set("name")} autoComplete="name" />
      </label>
      <label className="block">
        <span className="label">Phone / WhatsApp</span>
        <input className="input" type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" />
      </label>
      <label className="block sm:col-span-2">
        <span className="label">Email</span>
        <input className="input" type="email" value={f.email} onChange={set("email")} autoComplete="email" />
      </label>
      <label className="block sm:col-span-2">
        <span className="label">Message *</span>
        <textarea className="input" rows={5} value={f.message} onChange={set("message")} placeholder="Tell us about your event — date, venue, guest count…" />
      </label>
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button type="submit" className="btn btn-gold">
          <Icon name="whatsapp" className="h-4 w-4" /> Send on WhatsApp
        </button>
        <button
          type="button"
          className="btn btn-outline-dark"
          onClick={() => {
            if (check()) window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Website enquiry — ${f.name}`)}&body=${encodeURIComponent(body())}`;
          }}
        >
          <Icon name="mail" className="h-4 w-4" /> Send by email
        </button>
      </div>
    </form>
  );
}
