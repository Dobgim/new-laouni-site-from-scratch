import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { site, money } from "@/config/site";
import { images } from "@/config/images";
import { areas, getArea } from "@/data/areas";
import { getProduct, categoryOfProduct } from "@/data/equipment";
import { bookingTerms } from "@/data/packages";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { FaqSection } from "@/components/ui/FaqSection";
import { ParallaxCta } from "@/components/ui/ParallaxCta";
import { ProductCard } from "@/components/quote/ProductGrid";
import { Icon } from "@/components/ui/Icon";

type Props = { params: Promise<{ area: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArea((await params).area);
  if (!a) return {};
  return buildMetadata({
    title: `Event & Party Hire in ${a.name}`,
    description: `Event and party hire in ${a.name}: chairs, tables, tents, décor, sound and more, delivered to ${a.suburbs.slice(0, 3).join(", ")} and surrounds. Delivery from ${money(a.deliveryFee)}.`,
    path: `/service-areas/${a.slug}`,
    image: images[a.image],
  });
}

export default async function AreaPage({ params }: Props) {
  const a = getArea((await params).area);
  if (!a) notFound();
  const popular = a.popular.map((id) => getProduct(id)).filter((p) => !!p);
  const popularCats = Array.from(new Set(a.popular.map((id) => categoryOfProduct(id)).filter((c) => !!c)));
  const nearby = areas.filter((x) => x.slug !== a.slug);

  return (
    <>
      <PageHero
        title={`Event & Party Hire in ${a.name}`}
        subtitle={a.intro}
        image={images[a.image]}
        crumbs={[
          { label: "Service Areas", href: "/service-areas" },
          { label: a.name, href: `/service-areas/${a.slug}` },
        ]}
      >
        <Link href="/quote" className="btn btn-gold">
          Get a quote for {a.name} <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow mb-4">Areas covered</p>
            <h2 className="text-4xl lg:text-5xl">Suburbs we serve in {a.name}</h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {a.suburbs.map((s) => (
                <li key={s} className="flex items-center gap-2 text-[0.95rem]">
                  <Icon name="pin" className="h-4 w-4 shrink-0 text-gold" /> {s}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">Don&apos;t see your suburb? We probably still deliver — just ask.</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[24px] bg-ivory p-8 lg:p-10">
            <p className="eyebrow mb-4">Delivery info</p>
            <dl className="divide-y divide-line">
              {[
                ["Delivery & collection", `from ${money(a.deliveryFee)}`],
                ["Minimum delivery order", money(bookingTerms.minimumDeliveryOrder)],
                ["Lead time", a.leadTime],
                ["Setup crew", "Available — add it in the quote builder"],
                ["Weekend delivery", "Yes"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-4">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow={`Popular in ${a.name}`} title="Most-hired items" />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {popular.map((p) => (
              <StaggerItem key={p.id}>
                <ProductCard p={p} />
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {popularCats.map((c) => (
              <Link key={c.slug} href={`/equipment-hire/${c.slug}`} className="rounded-full border border-line bg-white px-5 py-2.5 text-sm hover:border-gold">
                {c.name} in {a.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={a.faqs} title={`Event hire in ${a.name}: FAQs`} />

      <section className="border-t border-line bg-white py-14">
        <div className="container-x text-center">
          <p className="eyebrow mb-5 justify-center">Other areas</p>
          <ul className="flex flex-wrap justify-center gap-3">
            {nearby.map((x) => (
              <li key={x.slug}>
                <Link href={`/service-areas/${x.slug}`} className="inline-block rounded-full border border-line px-5 py-2.5 text-sm hover:border-gold hover:text-gold-dark">
                  {x.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ParallaxCta title={`Planning an event in ${a.name}?`} text={`Tell us your date and venue in ${a.name} — we'll send an itemised quote, usually the same day. ${site.name} delivers, sets up and collects.`} image={images[a.image]} />
    </>
  );
}
