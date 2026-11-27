import Image from "next/image";
import type { SiteImage } from "@/config/images";
import type { Crumb } from "@/lib/seo";
import { Breadcrumbs } from "./Breadcrumbs";
import { FadeIn, WordReveal } from "./HeroText";

/** Cinematic hero used on every inner page. */
export function PageHero({
  title,
  subtitle,
  eyebrow,
  image,
  crumbs,
  children,
  size = "md",
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  image: SiteImage;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <section className={`relative flex items-end overflow-hidden bg-night text-white ${size === "lg" ? "min-h-[88svh]" : "min-h-[64svh] lg:min-h-[72vh]"}`}>
      <div className="absolute inset-0">
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="animate-kenburns object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/35" />
      </div>
      <div className="container-x relative z-10 pb-14 pt-36 lg:pb-20">
        {crumbs && (
          <FadeIn delay={0.1} className="mb-6">
            <Breadcrumbs crumbs={crumbs} />
          </FadeIn>
        )}
        {eyebrow && (
          <FadeIn delay={0.15}>
            <p className="eyebrow mb-5">{eyebrow}</p>
          </FadeIn>
        )}
        <WordReveal text={title} className="max-w-4xl text-[2.5rem] leading-[1.08] sm:text-6xl lg:text-[4.5rem]" />
        {subtitle && (
          <FadeIn delay={0.7}>
            <p className="mt-6 max-w-2xl text-lg text-white/80 lg:text-xl">{subtitle}</p>
          </FadeIn>
        )}
        {children && (
          <FadeIn delay={0.9} className="mt-9 flex flex-wrap gap-3">
            {children}
          </FadeIn>
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
    </section>
  );
}
