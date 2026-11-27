import { site } from "@/config/site";
import { images } from "@/config/images";
import { allFaqs } from "@/data/faqs";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSearch } from "@/components/ui/FaqSearch";
import { ParallaxCta } from "@/components/ui/ParallaxCta";

export const metadata = buildMetadata({
  title: `Event Hire FAQs — Booking, Delivery & Payment`,
  description: `Answers to common event hire questions in ${site.city}: booking, delivery, deposits, breakages, setup and more.`,
  path: "/faqs",
  image: images.weddingLongTable,
});

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={faqSchema(allFaqs)} />
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about booking, delivery, payment, damage and setup."
        image={images.weddingLongTable}
        crumbs={[{ label: "FAQs", href: "/faqs" }]}
      />
      <section className="section bg-ivory">
        <div className="container-x">
          <FaqSearch />
        </div>
      </section>
      <ParallaxCta title="Still have a question?" text="WhatsApp us any time — a real person will get back to you, usually within the hour." />
    </>
  );
}
