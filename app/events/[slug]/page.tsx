import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { money } from "@/config/site";
import { images } from "@/config/images";
import { events, getEvent } from "@/data/events";
import { getCategory } from "@/data/equipment";
import { getPackage } from "@/data/packages";
import type { GalleryItem } from "@/data/gallery";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { FaqSection } from "@/components/ui/FaqSection";
import { ParallaxCta } from "@/components/ui/ParallaxCta";
import { Gallery } from "@/components/ui/Gallery";
import { EventCard } from "@/components/ui/Cards";
import { Icon } from "@/components/ui/Icon";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ev = getEvent((await params).slug);
  if (!ev) return {};
  return buildMetadata({ title: ev.metaTitle, description: ev.metaDescription, path: `/events/${ev.slug}`, image: images[ev.image] });
}

export default async function EventPage({ params }: Props) {
  const ev = getEvent((await params).slug);
  if (!ev) notFound();
  const pkg = getPackage(ev.recommendedPackage);
  const galleryItems: GalleryItem[] = ev.gallery.map((g) => ({ image: g, category: "Weddings", caption: images[g].alt }));
  const others = events.filter((e) => e.slug !== ev.slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={ev.heroTitle}
        subtitle={ev.blurb}
        image={images[ev.image]}
        crumbs={[
          { label: "Events We Do", href: "/events" },
          { label: ev.name, href: `/events/${ev.slug}` },
        ]}
      >
        <Link href="/quote" className="btn btn-gold">
          Get a quote <Icon name="arrow" className="h-4 w-4" />
        </Link>
        <Link href="/pricing" className="btn btn-outline-light">
          See packages
        </Link>
      </PageHero>

      <section className="bg-white py-16 lg:py-20">
        <Reveal className="container-x max-w-4xl text-center">
          <p className="eyebrow mb-5 justify-center">{ev.name}</p>
          <p className="font-serif text-2xl leading-relaxed sm:text-3xl">{ev.intro}</p>
        </Reveal>
      </section>

      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="What we provide" title={`Everything for ${ev.name.toLowerCase()}`} />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ev.provide.map((p) => {
              const cat = getCategory(p.category);
              return (
                <StaggerItem key={p.title}>
                  <Link href={`/equipment-hire/${p.category}`} className="group flex h-full flex-col rounded-[20px] bg-white p-8 shadow-soft transition-shadow hover:shadow-lift">
                    <Icon name={cat?.icon ?? "sparkle"} className="h-8 w-8 text-gold" />
                    <h3 className="mt-5 text-2xl">{p.title}</h3>
                    <p className="mt-2 text-muted">{p.text}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-gold-dark">
                      {cat?.name} <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {pkg && (
        <section className="bg-night py-20 text-white lg:py-28">
          <div className="container-x grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow mb-4">Recommended package</p>
              <h2 className="text-4xl lg:text-5xl">{pkg.name}</h2>
              <p className="mt-5 text-lg text-white/70">{pkg.summary}</p>
              <p className="mt-6">
                from <span className="font-serif text-5xl text-gold">{money(pkg.fromPrice)}</span> <span className="text-white/50">{pkg.priceNote}</span>
              </p>
              <Link href="/pricing" className="btn btn-gold mt-8">
                Compare all packages <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="space-y-4 rounded-[24px] border border-white/10 bg-white/5 p-8">
                {pkg.includes.map((i) => (
                  <li key={i} className="flex gap-3">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold" /> {i}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      )}

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Inspiration" title={`${ev.name} gallery`} />
          <Gallery items={galleryItems} />
          <div className="mt-10 text-center">
            <Link href="/gallery" className="btn btn-outline-dark">
              View full gallery
            </Link>
          </div>
        </div>
      </section>

      <FaqSection items={ev.faqs} title={`${ev.name} FAQs`} bg="bg-ivory" />

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="More events" title="Other events we do" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((e) => (
              <EventCard key={e.slug} ev={e} />
            ))}
          </div>
        </div>
      </section>

      <ParallaxCta image={images[ev.gallery[1] ?? ev.image]} />
    </>
  );
}
