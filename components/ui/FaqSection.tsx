import type { QA } from "@/data/equipment";
import { faqSchema } from "@/lib/seo";
import { FaqAccordion } from "./Faq";
import { JsonLd } from "./JsonLd";
import { SectionHeading } from "./SectionHeading";

/** FAQ block with FAQPage schema. */
export function FaqSection({
  title = "Frequently asked questions",
  eyebrow = "FAQs",
  items,
  bg = "bg-white",
}: {
  title?: string;
  eyebrow?: string;
  items: QA[];
  bg?: string;
}) {
  return (
    <section className={`section ${bg}`}>
      <JsonLd data={faqSchema(items)} />
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading eyebrow={eyebrow} title={title} align="left" text="Still have a question? WhatsApp us any time — we usually reply within the hour." />
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
