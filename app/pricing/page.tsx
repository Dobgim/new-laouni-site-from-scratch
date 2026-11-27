import Link from "next/link";
import { site, money } from "@/config/site";
import { images } from "@/config/images";
import { packages, bookingTerms } from "@/data/packages";
import { areas } from "@/data/areas";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ParallaxCta } from "@/components/ui/ParallaxCta";
import { Icon } from "@/components/ui/Icon";

export const metadata = buildMetadata({
  title: `Event Hire Packages & Pricing in ${site.city}`,
  description: `Event hire packages and prices in ${site.city}: Equipment Only, Equipment + Setup, Décor & Styling and Full Event Planning. Clear deposit, delivery and cancellation terms.`,
  path: "/pricing",
  image: images.weddingRoundTable,
});

export default function PricingPage() {
  const minFee = Math.min(...areas.map((a) => a.deliveryFee));
  return (
    <>
      <PageHero
        title="Packages & Pricing"
        subtitle="Transparent 'from' prices, clear booking terms and no surprises on the invoice."
        image={images.weddingRoundTable}
        crumbs={[{ label: "Packages & Pricing", href: "/pricing" }]}
      />

      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="Packages" title="Choose how much we do" text="Every package can be tailored. Prices are 'from' prices — your itemised quote confirms the final amount." />
          <Stagger className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
            {packages.map((p) => (
              <StaggerItem
                key={p.id}
                className={`relative flex flex-col rounded-[24px] p-8 lg:p-9 ${p.popular ? "bg-night text-white shadow-lift ring-1 ring-gold xl:-translate-y-4" : "bg-white shadow-soft"}`}
              >
                {p.popular && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-ink">Most popular</span>}
                <h2 className="text-[1.75rem]">{p.name}</h2>
                <p className={`mt-3 text-[0.95rem] ${p.popular ? "text-white/70" : "text-muted"}`}>{p.summary}</p>
                <p className="mt-7">
                  <span className={`text-sm ${p.popular ? "text-white/60" : "text-muted"}`}>from </span>
                  <span className="font-serif text-5xl text-gold">{money(p.fromPrice)}</span>
                </p>
                <p className={`text-xs ${p.popular ? "text-white/50" : "text-muted"}`}>{p.priceNote}</p>
                <ul className="mt-7 space-y-3 text-[0.95rem]">
                  {p.includes.map((i) => (
                    <li key={i} className="flex gap-3">
                      <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold" /> {i}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Link href="/quote" className={`btn w-full ${p.popular ? "btn-gold" : "btn-outline-dark"}`}>
                    Start my quote
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Booking terms" title="Simple, fair terms" align="left" />
            <Reveal className="grid grid-cols-2 gap-4">
              {[
                [`${bookingTerms.depositPercent}%`, "Deposit to book"],
                [`${bookingTerms.balanceDueDays} days`, "Balance due before event"],
                [money(bookingTerms.minimumDeliveryOrder), "Minimum delivery order"],
                [`from ${money(minFee)}`, "Delivery & collection"],
              ].map(([v, l]) => (
                <div key={l} className="rounded-[20px] bg-ivory p-6">
                  <p className="font-serif text-3xl text-gold-dark">{v}</p>
                  <p className="mt-1 text-sm text-muted">{l}</p>
                </div>
              ))}
            </Reveal>
          </div>
          <Stagger className="divide-y divide-line border-y border-line">
            {bookingTerms.terms.map((t) => (
              <StaggerItem key={t.title} className="grid gap-2 py-6 sm:grid-cols-[180px_1fr] sm:gap-8">
                <h3 className="font-sans text-base font-semibold">{t.title}</h3>
                <p className="text-muted">{t.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <p className="container-x mt-12 text-center text-sm text-muted">
          Full details in our{" "}
          <Link href="/terms-and-conditions" className="link-underline text-gold-dark">
            terms & conditions
          </Link>
          . Delivery fees per area are listed on our{" "}
          <Link href="/service-areas" className="link-underline text-gold-dark">
            service areas
          </Link>{" "}
          page.
        </p>
      </section>

      <ParallaxCta />
    </>
  );
}
