import { site } from "@/config/site";
import { images } from "@/config/images";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QuoteBuilder } from "@/components/quote/QuoteBuilder";
import { GuestCalculator } from "@/components/quote/GuestCalculator";
import { QuoteSendForm } from "@/components/quote/QuoteSendForm";
import { Icon } from "@/components/ui/Icon";

export const metadata = buildMetadata({
  title: `Get an Instant Event Hire Quote in ${site.city}`,
  description: `Build your event hire quote online: choose chairs, tables, tents, décor and more, see a live estimated total, then send it to us on WhatsApp or email.`,
  path: "/quote",
  image: images.weddingTentDining,
});

export default function QuotePage() {
  return (
    <>
      <PageHero
        title="Get an Instant Quote"
        subtitle="Pick your items, see a live estimate, and send your list to us on WhatsApp in one tap."
        image={images.weddingTentDining}
        crumbs={[{ label: "Get a Quote", href: "/quote" }]}
      >
        <a href="#builder" className="btn btn-gold">
          Start building <Icon name="arrow" className="h-4 w-4" />
        </a>
        <a href="#calculator" className="btn btn-outline-light">
          Guest calculator
        </a>
      </PageHero>

      <section id="builder" className="scroll-mt-20 bg-ivory py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Step 1" title="Choose your items" align="left" text="Browse by category or search. Your quote is saved automatically as you go." />
          <QuoteBuilder />
        </div>
      </section>

      <section id="calculator" className="scroll-mt-20 bg-white py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Guest calculator" title="Not sure how much you need?" align="left" text="Enter your guest count and layout — we'll recommend quantities and tent size you can add straight to your quote." />
          <div className="rounded-[28px] bg-ivory p-5 sm:p-8 lg:p-10">
            <GuestCalculator />
          </div>
        </div>
      </section>

      <section id="send" className="scroll-mt-20 bg-ivory py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Step 2" title="Send us your quote" align="left" />
            <ul className="space-y-4 text-muted">
              {[
                "We check stock for your date",
                "You get a formal quote, usually the same day",
                "Pay a 50% deposit to secure your booking",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] bg-white p-6 shadow-soft sm:p-10">
            <QuoteSendForm />
          </div>
        </div>
      </section>
    </>
  );
}
