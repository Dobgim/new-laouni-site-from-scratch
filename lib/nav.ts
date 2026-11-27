import { categories } from "@/data/equipment";
import { events } from "@/data/events";
import { areas } from "@/data/areas";

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: NavLink[] };

/** Main navigation — built from the data files so new categories/areas appear automatically. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Equipment Hire",
    href: "/equipment-hire",
    children: categories.map((c) => ({ label: c.navLabel, href: `/equipment-hire/${c.slug}` })),
  },
  {
    label: "Events We Do",
    href: "/events",
    children: events.map((e) => ({ label: e.navLabel, href: `/events/${e.slug}` })),
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  {
    label: "Service Areas",
    href: "/service-areas",
    children: areas.map((a) => ({ label: a.name, href: `/service-areas/${a.slug}` })),
  },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}
