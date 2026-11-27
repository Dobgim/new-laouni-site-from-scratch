import Link from "next/link";
import { site, whatsappLink, defaultWhatsappMessage } from "@/config/site";
import { categories } from "@/data/equipment";
import { events } from "@/data/events";
import { areas } from "@/data/areas";
import { posts } from "@/data/blog";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Logo } from "./Logo";

const company = [
  { label: "Home", href: "/" },
  { label: "Equipment Hire", href: "/equipment-hire" },
  { label: "Events We Do", href: "/events" },
  { label: "Packages & Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
  { label: "Get a Quote", href: "/quote" },
];

const socials: { name: IconName; label: string; href: string }[] = [
  { name: "instagram", label: "Instagram", href: site.socials.instagram },
  { name: "facebook", label: "Facebook", href: site.socials.facebook },
  { name: "tiktok", label: "TikTok", href: site.socials.tiktok },
  { name: "whatsapp", label: "WhatsApp", href: whatsappLink(defaultWhatsappMessage) },
];

function Col({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="link-underline text-[0.92rem] text-white/65 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-night pb-28 pt-20 text-white lg:pb-10">
      <div className="container-x">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm text-white/60">
              {site.tagline} in {site.city} and surrounds. Furniture, tents, décor, sound, staging and everything in between — delivered, set up and collected.
            </p>
            <ul className="mt-8 space-y-3 text-[0.92rem] text-white/75">
              <li className="flex gap-3">
                <Icon name="phone" className="h-5 w-5 shrink-0 text-gold" />
                <a href={`tel:${site.phoneHref}`} className="hover:text-white">{site.phoneDisplay}</a>
              </li>
              <li className="flex gap-3">
                <Icon name="mail" className="h-5 w-5 shrink-0 text-gold" />
                <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <Icon name="pin" className="h-5 w-5 shrink-0 text-gold" />
                <span>
                  {site.address.street}, {site.address.locality}
                </span>
              </li>
              <li className="flex gap-3">
                <Icon name="clock" className="h-5 w-5 shrink-0 text-gold" />
                <span>
                  {site.hours[0].days}: {site.hours[0].time}
                </span>
              </li>
            </ul>
            <div className="mt-8 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${s.label}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all hover:border-gold hover:bg-gold hover:text-ink"
                >
                  <Icon name={s.name} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <Col title="Company" links={company} />
            <Col title="Equipment" links={categories.map((c) => ({ label: c.navLabel, href: `/equipment-hire/${c.slug}` }))} />
            <Col title="Events" links={events.map((e) => ({ label: e.navLabel, href: `/events/${e.slug}` }))} />
            <div className="space-y-10">
              <Col title="Service areas" links={areas.map((a) => ({ label: a.name, href: `/service-areas/${a.slug}` }))} />
            </div>
          </div>
        </div>
        <div className="grid gap-8 border-b border-white/10 py-10 sm:grid-cols-2">
          <Col title="From the blog" links={posts.map((p) => ({ label: p.title, href: `/blog/${p.slug}` }))} />
          <div className="sm:text-right">
            <p className="font-serif text-2xl">Ready when you are.</p>
            <Link href="/quote" className="btn btn-gold mt-5">
              Build your quote <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-8 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="hover:text-white">Terms & Conditions</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
