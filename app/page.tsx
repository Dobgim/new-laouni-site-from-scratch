import Image from "next/image";
import Link from "next/link";
import { site, money, whatsappLink, defaultWhatsappMessage } from "@/config/site";
import { images } from "@/config/images";
import { categories } from "@/data/equipment";
import { events } from "@/data/events";
import { packages } from "@/data/packages";
import { gallery } from "@/data/gallery";
import { areas } from "@/data/areas";
import { posts } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Counter } from "@/components/ui/Counter";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryCard, BlogCard } from "@/components/ui/Cards";
import { ParallaxCta, ParallaxDivider } from "@/components/ui/ParallaxCta";
import { ReviewsCarousel } from "@/components/ui/ReviewsCarousel";
import { FadeIn, WordReveal } from "@/components/ui/HeroText";

export const metadata = buildMetadata({
  title: `Premium Event, Party & Wedding Hire in ${site.city}`,
  description: `Premium event and party hire in ${site.city}: chairs, tables, stretch tents, décor, sound, lighting, staging and full setup. Get an instant online quote.`,
  path: "/",
});

const why: { icon: IconName; title: string; text: string }[] = [
  { icon: "tag", title: "Transparent pricing", text: "Clear prices online and an itemised quote — no surprise fees on the invoice." },
  { icon: "truck", title: "On-time delivery", text: "Our own trucks and crews, with delivery windows confirmed before your event." },
  { icon: "sparkle", title: "Clean, premium stock", text: "Every item is cleaned, checked and wrapped before it leaves the warehouse." },
  { icon: "users", title: "Professional setup crew", text: "Uniformed teams who set up to your floor plan and clear away afterwards." },
  { icon: "layers", title: "One supplier for everything", text: "Tents to teaspoons — one booking, one invoice, one point of contact." },
  { icon: "chat", title: "WhatsApp support", text: "Real people answering quickly, from first quote to the night of your event." },
];

const steps = [
  { title: "Choose items", text: "Browse our catalogue or use the guest calculator to build your list." },
  { title: "Get your quote", text: "Send it on WhatsApp or email and receive a formal quote, usually same day." },
  { title: "Pay deposit", text: "A 50% deposit secures your date and stock." },
  { title: "We deliver & collect", text: "We deliver, set up if you like, and collect after the party." },
];

export default function HomePage() {
  const featuredEvents = ["weddings", "corporate", "birthdays", "festivals"].map((s) => events.find((e) => e.slug === s)!);
  const hero = images.weddingTentDance;

  return (
    <>
      {/* 1. Hero */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-night text-white">
        <div className="absolute inset-0">
          <Image src={hero.src} alt={hero.alt} fill priority sizes="100vw" className="animate-kenburns object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/80" />
        </div>
        <div className="container-x relative z-10 pt-24">
          <FadeIn delay={0.1}>
            <p className="eyebrow mb-6">
              {site.tagline} · {site.city}
            </p>
          </FadeIn>
          <WordReveal text="Unforgettable Events Start Here" className="max-w-5xl text-[2.6rem] leading-[1.04] sm:text-7xl lg:text-[5.5rem]" />
          <FadeIn delay={0.9}>
            <p className="mt-7 max-w-2xl text-lg text-white/80 lg:text-xl">
              Premium event and party hire in {site.city}, {site.country} — stretch tents, Tiffany chairs, décor, sound and staging, delivered and set up by one trusted team.
            </p>
          </FadeIn>
          <FadeIn delay={1.1} className="mt-10 flex flex-wrap gap-3">
            <Link href="/quote" className="btn btn-gold">
              Get an Instant Quote <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <a href={whatsappLink(defaultWhatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
              <Icon name="whatsapp" className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </FadeIn>
        </div>
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-white/60 lg:flex">
          Scroll
          <span className="h-12 w-px bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* 2. Stats */}
      <section className="border-b border-line bg-white">
        <div className="container-x grid grid-cols-2 divide-line py-12 lg:grid-cols-4 lg:divide-x lg:py-16">
          {site.stats.map((s) => (
            <Reveal key={s.label} className="px-4 py-4 text-center">
              <p className="font-serif text-4xl text-ink sm:text-5xl lg:text-6xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Categories */}
      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="Equipment hire" title="Everything for your event, in one place" text="Nine categories, thousands of items — all cleaned, checked and ready for your date." />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {categories.map((c) => (
              <StaggerItem key={c.slug}>
                <CategoryCard cat={c} />
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-12 text-center">
            <Link href="/equipment-hire" className="btn btn-outline-dark">
              Browse all equipment <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Events we do */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Events we do" title="Made for the moments that matter" />
          <div className="space-y-20 lg:space-y-28">
            {featuredEvents.map((ev, idx) => {
              const img = images[ev.image];
              return (
                <div key={ev.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                  <Reveal className={`group relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-soft ${idx % 2 ? "lg:order-2" : ""}`}>
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="zoom-img object-cover" />
                  </Reveal>
                  <Reveal delay={0.1}>
                    <p className="eyebrow mb-4">0{idx + 1}</p>
                    <h3 className="text-4xl lg:text-5xl">{ev.name}</h3>
                    <p className="mt-5 text-lg text-muted">{ev.intro}</p>
                    <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                      {ev.provide.slice(0, 4).map((p) => (
                        <li key={p.title} className="flex items-center gap-2 text-[0.95rem]">
                          <Icon name="check" className="h-4 w-4 text-gold" /> {p.title}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/events/${ev.slug}`} className="btn btn-outline-dark mt-8">
                      {ev.name} hire <Icon name="arrow" className="h-4 w-4" />
                    </Link>
                  </Reveal>
                </div>
              );
            })}
          </div>
          <div className="mt-16 text-center">
            <Link href="/events" className="link-underline font-semibold text-gold-dark">
              See all event types →
            </Link>
          </div>
        </div>
      </section>

      <ParallaxDivider image={images.weddingDrapedHall} caption="“Details make perfection, and perfection is not a detail.”" />

      {/* 5. Why choose us */}
      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="Why choose us" title={`Why ${site.city} hosts choose ${site.shortName}`} />
          <Stagger className="grid gap-px overflow-hidden rounded-[24px] bg-line sm:grid-cols-2 lg:grid-cols-3">
            {why.map((w) => (
              <StaggerItem key={w.title} className="group bg-white p-8 transition-colors duration-500 hover:bg-ivory lg:p-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                  <Icon name={w.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-2xl">{w.title}</h3>
                <p className="mt-3 text-muted">{w.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 6. Packages */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Packages" title="A package for every kind of host" text="From simple drop-offs to full planning — start with a package and tailor it to your event." />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((p) => (
              <StaggerItem key={p.id} className={`relative flex flex-col rounded-[20px] border p-8 ${p.popular ? "border-gold bg-night text-white shadow-lift" : "border-line bg-white"}`}>
                {p.popular && <span className="absolute -top-3 left-8 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">Most popular</span>}
                <h3 className="text-2xl">{p.name}</h3>
                <p className={`mt-3 text-sm ${p.popular ? "text-white/70" : "text-muted"}`}>{p.summary}</p>
                <p className="mt-6 text-sm">
                  from <span className="font-serif text-4xl text-gold">{money(p.fromPrice)}</span>
                </p>
                <p className={`text-xs ${p.popular ? "text-white/50" : "text-muted"}`}>{p.priceNote}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-12 text-center">
            <Link href="/pricing" className="btn btn-gold">
              Compare packages & pricing <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Guest calculator teaser */}
      <section className="bg-night text-white">
        <div className="container-x grid items-center gap-10 py-20 lg:grid-cols-2 lg:py-28">
          <Reveal>
            <p className="eyebrow mb-4">Guest calculator</p>
            <h2 className="text-4xl lg:text-5xl">How many chairs, tables and glasses do you need?</h2>
            <p className="mt-5 text-lg text-white/70">
              Enter your guest count and layout. We&apos;ll recommend chairs, tables, linen, crockery, glassware and tent size — then add it all to your quote in one click.
            </p>
            <Link href="/quote#calculator" className="btn btn-gold mt-8">
              Try the guest calculator <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.15} className="rounded-[24px] border border-white/10 bg-white/5 p-8 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.2em] text-white/50">Example · 150 guests · round tables</p>
            <ul className="mt-6 divide-y divide-white/10">
              {[
                ["Tiffany chairs", "158"],
                ["Round tables (10 seater)", "15"],
                ["Round tablecloths", "15"],
                ["Dinner plates & cutlery", "165"],
                ["Wine & water glasses", "165 each"],
                ["Stretch tent", "15m × 20m"],
              ].map(([k, v]) => (
                <li key={k} className="flex justify-between py-3">
                  <span className="text-white/75">{k}</span>
                  <span className="font-semibold text-gold">{v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 8. Gallery preview */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Gallery" title="Recent events" />
          <Stagger className="columns-2 gap-4 lg:columns-4 [&>*]:mb-4">
            {gallery.slice(0, 8).map((g, k) => {
              const img = images[g.image];
              return (
                <StaggerItem key={k} className="break-inside-avoid">
                  <Link href="/gallery" className={`group relative block overflow-hidden rounded-[16px] ${g.tall ? "aspect-[3/4]" : "aspect-square"}`}>
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="zoom-img object-cover" />
                    <span className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/30" />
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
          <div className="mt-10 text-center">
            <Link href="/gallery" className="btn btn-outline-dark">
              View full gallery <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Reviews */}
      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="Reviews" title="What our clients say" />
          <ReviewsCarousel />
        </div>
      </section>

      {/* 10. How it works */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="Four simple steps" />
          <Stagger className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent lg:block" />
            {steps.map((s, k) => (
              <StaggerItem key={s.title} className="relative text-center">
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-white font-serif text-xl text-gold">{k + 1}</span>
                <h3 className="mt-6 text-2xl">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-muted">{s.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 11. Service areas */}
      <section className="border-y border-line bg-ivory py-14">
        <div className="container-x">
          <Reveal className="flex flex-col items-center gap-6 text-center">
            <p className="eyebrow">Areas we serve</p>
            <ul className="flex flex-wrap justify-center gap-3">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/service-areas/${a.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium transition-colors hover:border-gold hover:text-gold-dark">
                    <Icon name="pin" className="h-4 w-4 text-gold" /> {a.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/service-areas" className="link-underline text-sm font-semibold text-gold-dark">
              Delivery fees & all areas →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 12. Blog */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="From the blog" title="Planning tips & guides" />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {posts.slice(0, 3).map((p) => (
              <StaggerItem key={p.slug}>
                <BlogCard post={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 13. CTA */}
      <ParallaxCta />
    </>
  );
}
