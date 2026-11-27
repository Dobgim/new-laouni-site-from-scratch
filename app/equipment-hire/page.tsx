import { site } from "@/config/site";
import { images } from "@/config/images";
import { categories } from "@/data/equipment";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { CategoryCard } from "@/components/ui/Cards";
import { ParallaxCta } from "@/components/ui/ParallaxCta";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export const metadata = buildMetadata({
  title: `Event Equipment Hire in ${site.city}`,
  description: `Browse event equipment hire in ${site.city}: furniture, tents and marquees, catering equipment, décor, sound and lighting, staging, generators, entertainment and golf carts.`,
  path: "/equipment-hire",
  image: images.weddingRoundTable,
});

export default function EquipmentHirePage() {
  return (
    <>
      <PageHero
        title={`Event Equipment Hire in ${site.city}`}
        subtitle="Nine categories of premium stock — browse, add items to your quote, and we'll deliver, set up and collect."
        image={images.weddingRoundTable}
        crumbs={[{ label: "Equipment Hire", href: "/equipment-hire" }]}
      />
      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="Categories" title="Choose a category" text="Every item is cleaned, checked and wrapped before delivery. Prices shown are 'from' prices per item, per event." />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {categories.map((c) => (
              <StaggerItem key={c.slug}>
                <CategoryCard cat={c} />
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-16 rounded-[24px] border border-line bg-white p-8 text-center lg:p-12">
            <h2 className="text-3xl">Not sure what you need?</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">Our guest calculator recommends chairs, tables, linen, tableware and tent size for your guest count.</p>
            <Link href="/quote#calculator" className="btn btn-gold mt-6">
              Open the guest calculator <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <ParallaxCta />
    </>
  );
}
