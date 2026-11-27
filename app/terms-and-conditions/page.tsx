import { site } from "@/config/site";
import { images } from "@/config/images";
import { bookingTerms } from "@/data/packages";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Blocks } from "@/components/ui/RichText";

export const metadata = buildMetadata({
  title: "Terms & Conditions of Hire",
  description: `${site.name} terms and conditions of hire: deposits, payment, delivery, breakages, cancellations and setup.`,
  path: "/terms-and-conditions",
  image: images.weddingRoundTable,
});

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms & Conditions" image={images.weddingRoundTable} crumbs={[{ label: "Terms & Conditions", href: "/terms-and-conditions" }]} />
      <section className="bg-white py-16 lg:py-24">
        <div className="container-x max-w-3xl">
          <p className="text-sm text-muted">Template — have these terms reviewed for your business before going live.</p>
          <Blocks
            blocks={[
              { type: "p", text: `These terms apply to all hire bookings with ${site.name}. By paying a deposit you accept these terms.` },
              ...bookingTerms.terms.flatMap((t) => [
                { type: "h2" as const, text: t.title },
                { type: "p" as const, text: t.text },
              ]),
              { type: "h2", text: "Care of hired items" },
              { type: "p", text: "The hirer is responsible for items from delivery until collection. Keep furniture, linen and electronics under cover and away from rain. Do not move installed tents or stages." },
              { type: "h2", text: "Access & site" },
              { type: "p", text: "The hirer must provide safe access for our vehicles and crew. Additional charges may apply for long carries, stairs or restricted access not disclosed at booking." },
              { type: "h2", text: "Weather" },
              { type: "p", text: "For safety, our crew may delay or refuse to install tents, staging or inflatables in high winds or storms. Inflatables must not be used in rain or wind." },
              { type: "h2", text: "Liability" },
              { type: "p", text: "We are not liable for injury or loss caused by misuse of equipment or failure to follow our safety instructions." },
              { type: "p", text: "Questions? See our [FAQs](/faqs) or [contact us](/contact)." },
            ]}
          />
        </div>
      </section>
    </>
  );
}
