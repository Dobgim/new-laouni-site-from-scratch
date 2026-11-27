"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site, whatsappLink, defaultWhatsappMessage } from "@/config/site";
import { useQuote } from "@/components/quote/QuoteProvider";
import { Icon } from "@/components/ui/Icon";

/** WhatsApp button, quote badge, back-to-top, mobile bottom bar and "added" toast. */
export function FloatingActions() {
  const { count, ready, toast } = useQuote();
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onQuotePage = pathname === "/quote";

  return (
    <>
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 left-1/2 z-[55] flex -translate-x-1/2 items-center gap-3 rounded-full bg-night px-5 py-3 text-sm text-white shadow-lift lg:bottom-8"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-ink">
              <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            <span className="max-w-[60vw] truncate">{toast}</span>
            {!onQuotePage && (
              <Link href="/quote" className="font-semibold text-gold">
                View
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quote badge (bottom-left) */}
      <AnimatePresence>
        {ready && count > 0 && !onQuotePage && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="fixed bottom-24 left-4 z-40 lg:bottom-6 lg:left-6">
            <Link
              href="/quote"
              className="relative flex items-center gap-2 rounded-full border border-line bg-white p-1 text-sm font-semibold text-ink shadow-lift transition-transform hover:-translate-y-0.5 lg:py-2 lg:pl-2 lg:pr-4"
              aria-label={`Your quote: ${count} items`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-ink lg:h-9 lg:w-9">
                <Icon name="quote" className="h-[18px] w-[18px]" />
              </span>
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[0.65rem] text-white lg:hidden">{count}</span>
              <span className="hidden lg:inline">
                {count} {count === 1 ? "item" : "items"}
              </span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right stack: back-to-top + WhatsApp */}
      <div className="fixed bottom-24 right-4 z-40 flex flex-col items-center gap-3 lg:bottom-6 lg:right-6">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink shadow-soft transition-colors hover:border-gold hover:text-gold-dark"
              aria-label="Back to top"
            >
              <Icon name="arrowUp" className="h-[18px] w-[18px]" />
            </motion.button>
          )}
        </AnimatePresence>
        <a
          href={whatsappLink(defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift"
        >
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" aria-hidden="true" />
          <Icon name="whatsapp" className="relative h-7 w-7" strokeWidth={1.7} />
        </a>
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
        <div className="grid grid-cols-3">
          <a href={`tel:${site.phoneHref}`} className="flex flex-col items-center gap-1 py-2.5 text-[0.72rem] font-semibold text-ink">
            <Icon name="phone" className="h-5 w-5 text-gold-dark" /> Call
          </a>
          <a
            href={whatsappLink(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 border-x border-line py-2.5 text-[0.72rem] font-semibold text-ink"
          >
            <Icon name="whatsapp" className="h-5 w-5 text-[#1faa53]" /> WhatsApp
          </a>
          <Link href="/quote" className="relative flex flex-col items-center gap-1 bg-gold py-2.5 text-[0.72rem] font-semibold text-ink">
            <Icon name="quote" className="h-5 w-5" /> Get Quote
            {ready && count > 0 && (
              <span className="absolute right-[22%] top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[0.6rem] text-white">{count}</span>
            )}
          </Link>
        </div>
      </div>
    </>
  );
}
