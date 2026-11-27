"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { images, type SiteImage } from "@/config/images";
import { whatsappLink, defaultWhatsappMessage } from "@/config/site";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

/** Cinematic CTA band with a parallax background image. */
export function ParallaxCta({
  title = "Planning an event? Let's make it unforgettable.",
  text = "Tell us your date, venue and guest count — we'll put together a clear, itemised quote within one working day.",
  image = images.weddingDrapedHall,
}: {
  title?: string;
  text?: string;
  image?: SiteImage;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-night py-28 text-white lg:py-40">
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[15%]">
        <Image src={image.src} alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-black/65" />
      <Reveal className="container-x relative z-10 mx-auto max-w-4xl text-center">
        <p className="eyebrow mb-6 justify-center">Let&apos;s talk</p>
        <h2 className="text-[2.3rem] sm:text-5xl lg:text-6xl">{title}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/75">{text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/quote" className="btn btn-gold">
            Get an Instant Quote <Icon name="arrow" className="h-4 w-4" />
          </Link>
          <a href={whatsappLink(defaultWhatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
            <Icon name="whatsapp" className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}

/** Parallax image divider between sections. */
export function ParallaxDivider({ image, caption }: { image: SiteImage; caption?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-15%", "15%"]);
  return (
    <div ref={ref} className="relative h-[42vh] min-h-[260px] overflow-hidden bg-night">
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[20%]">
        <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-black/40" />
      {caption && (
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <p className="max-w-3xl font-serif text-3xl italic text-white sm:text-4xl lg:text-5xl">{caption}</p>
        </div>
      )}
    </div>
  );
}
