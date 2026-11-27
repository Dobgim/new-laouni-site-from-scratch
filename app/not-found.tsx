import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { images } from "@/config/images";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  const img = images.weddingDrapedHall;
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-night px-4 text-center text-white">
      <Image src={img.src} alt="" fill priority sizes="100vw" className="animate-kenburns object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80" />
      <div className="relative z-10 max-w-2xl">
        <p className="font-serif text-[7rem] leading-none text-gold sm:text-[10rem]">404</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">This page has left the party</h1>
        <p className="mt-5 text-lg text-white/70">The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back to the celebration.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-gold">
            Back to home <Icon name="arrow" className="h-4 w-4" />
          </Link>
          <Link href="/equipment-hire" className="btn btn-outline-light">
            Browse equipment
          </Link>
        </div>
      </div>
    </section>
  );
}
