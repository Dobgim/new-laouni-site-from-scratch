"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { mainNav, isActive, type NavItem } from "@/lib/nav";
import { site, whatsappLink, defaultWhatsappMessage } from "@/config/site";
import { useQuote } from "@/components/quote/QuoteProvider";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

const ease = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, ready } = useQuote();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Lock scroll while mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close dropdown on Escape / outside tap
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpenMenu(null), setMobileOpen(false));
    const onDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest("[data-dropdown]")) setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  const solid = scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
          solid ? "bg-white/95 py-3 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.25)] backdrop-blur-md" : "bg-gradient-to-b from-black/50 to-transparent py-5"
        }`}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Logo light={!solid} />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <DesktopItem key={item.href} item={item} pathname={pathname} solid={solid} open={openMenu === item.href} setOpen={(o) => setOpenMenu(o ? item.href : null)} />
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/quote" className="btn btn-gold btn-sm hidden sm:inline-flex">
              Get a Quote
              {ready && count > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[0.7rem] text-white">{count}</span>}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`flex h-11 w-11 items-center justify-center rounded-full border xl:hidden ${solid ? "border-line text-ink" : "border-white/40 text-white"}`}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>{mobileOpen && <MobileMenu pathname={pathname} onClose={() => setMobileOpen(false)} />}</AnimatePresence>
    </>
  );
}

function DesktopItem({ item, pathname, solid, open, setOpen }: { item: NavItem; pathname: string; solid: boolean; open: boolean; setOpen: (o: boolean) => void }) {
  const active = isActive(pathname, item.href);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const base = `relative px-2.5 py-2 text-[0.8rem] font-medium tracking-wide transition-colors 2xl:px-3.5 2xl:text-[0.85rem] ${
    active ? "text-gold" : solid ? "text-ink hover:text-gold-dark" : "text-white hover:text-gold-light"
  }`;
  const underline = (
    <span className={`absolute inset-x-2.5 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-300 2xl:inset-x-3.5 ${active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"}`} />
  );

  if (!item.children) {
    return (
      <li className="group/nav">
        <Link href={item.href} className={base} aria-current={active ? "page" : undefined}>
          {item.label}
          {underline}
        </Link>
      </li>
    );
  }

  const wide = item.children.length > 8;
  return (
    <li
      data-dropdown
      className="group/nav relative"
      onMouseEnter={() => {
        clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        closeTimer.current = setTimeout(() => setOpen(false), 150);
      }}
    >
      <div className="flex items-center">
        <Link href={item.href} className={base} aria-current={pathname === item.href ? "page" : undefined}>
          {item.label}
          {underline}
        </Link>
        <button
          type="button"
          className={`-ml-1.5 flex h-8 w-6 items-center justify-center ${active ? "text-gold" : solid ? "text-ink" : "text-white"}`}
          aria-label={`Show ${item.label} menu`}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name="chevron" className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease }}
            className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4"
          >
            <div className={`rounded-[18px] border border-line bg-white p-3 shadow-lift ${wide ? "w-[520px]" : "w-[300px]"}`}>
              <Link href={item.href} className="mb-1 flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-gold-dark hover:bg-ivory">
                View all {item.label.toLowerCase()} <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <ul className={wide ? "grid grid-cols-2" : ""}>
                {item.children.map((c) => {
                  const a = pathname === c.href;
                  return (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        aria-current={a ? "page" : undefined}
                        className={`block rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-ivory hover:text-gold-dark ${a ? "bg-ivory text-gold-dark" : "text-ink"}`}
                      >
                        {c.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileMenu({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col bg-night text-white xl:hidden"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ duration: 0.5, ease }}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div className="container-x flex items-center justify-between py-5">
        <Logo light onClick={onClose} />
        <button type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30" aria-label="Close menu">
          <Icon name="x" />
        </button>
      </div>
      <nav aria-label="Mobile" className="container-x flex-1 overflow-y-auto pb-10">
        <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}>
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href);
            const isOpen = expanded === item.href;
            return (
              <motion.li
                key={item.href}
                className="border-b border-white/10"
                variants={{ hidden: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } } }}
              >
                <div className="flex items-center justify-between">
                  <Link href={item.href} onClick={onClose} className={`block py-4 font-serif text-[1.65rem] ${active ? "text-gold" : "text-white"}`} aria-current={active ? "page" : undefined}>
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : item.href)}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20"
                      aria-label={`${isOpen ? "Hide" : "Show"} ${item.label} pages`}
                      aria-expanded={isOpen}
                    >
                      <Icon name="chevron" className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                <AnimatePresence initial={false}>
                  {item.children && isOpen && (
                    <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden pb-3">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={onClose} className={`block py-2 pl-4 text-[0.95rem] ${pathname === c.href ? "text-gold" : "text-white/70"}`}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </motion.ul>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-8 grid gap-3">
          <Link href="/quote" onClick={onClose} className="btn btn-gold">
            Get a Quote
          </Link>
          <a href={whatsappLink(defaultWhatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
            <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp us
          </a>
          <a href={`tel:${site.phoneHref}`} className="mt-2 text-center text-sm text-white/60">
            {site.phoneDisplay}
          </a>
        </motion.div>
      </nav>
    </motion.div>
  );
}
