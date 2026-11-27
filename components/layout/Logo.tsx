import Link from "next/link";
import { site } from "@/config/site";

/** Text logo — swap for an <Image> of your real logo when ready. */
export function Logo({ light = false, onClick }: { light?: boolean; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
      <span className="relative flex h-10 w-10 items-center justify-center">
        <span className="absolute inset-0 rotate-45 border border-gold transition-transform duration-700 group-hover:rotate-[225deg]" />
        <span className="font-serif text-lg text-gold">{site.shortName.charAt(0)}</span>
      </span>
      <span className="leading-none">
        <span className={`block font-serif text-[1.35rem] tracking-wide ${light ? "text-white" : "text-ink"}`}>{site.shortName}</span>
        <span className={`mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.35em] ${light ? "text-white/70" : "text-muted"}`}>Event Hire</span>
      </span>
    </Link>
  );
}
