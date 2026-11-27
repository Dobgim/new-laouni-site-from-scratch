import Image from "next/image";
import Link from "next/link";
import { site, money } from "@/config/site";
import { images } from "@/config/images";
import { areas } from "@/data/areas";
import { bookingTerms } from "@/data/packages";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ParallaxCta } from "@/components/ui/ParallaxCta";
import { Icon } from "@/components/ui/Icon";

export const metadata = buildMetadata({
  title: `Event Hire Service Areas — ${site.city} & ${site.region}`,
  description: `We deliver event and party hire across ${areas.map((a) => a.name).join(", ")}. See suburbs covered and delivery fees.`,
  path: "/service-areas",
  image: images.partyStringLights,
});

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        title="Service Areas"
        subtitle={`Delivery, setup and collection across ${site.city} and ${site.region}.`}
        image={images.partyStringLights}
        crumbs={[{ label: "Service Areas", href: "/service-areas" }]}
      />
      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="Where we deliver"
            title="Find your area"
            text={`Delivery fees cover delivery and collection for orders over ${money(bookingTerms.minimumDeliveryOrder)}. Outside these areas? Ask us — we travel for larger events.`}
          />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((a) => {
              const img = images[a.image];
              return (
                <StaggerItem key={a.slug}>
                  <Link href={`/service-areas/${a.slug}`} className="card group block h-full">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={img.src} alt={`Event hire in ${a.name}`} fill sizes="(min-width:1024px) 25vw, 50vw" className="zoom-img object-cover" />
                    </div>
                    <div className="p-6">
                      <h2 className="flex items-center gap-2 text-2xl">
                        <Icon name="pin" className="h-5 w-5 text-gold" /> {a.name}
                      </h2>
                      <p className="mt-2 text-sm text-muted">{a.suburbs.slice(0, 4).join(", ")} and more</p>
                      <p className="mt-4 text-sm">
                        Delivery from <strong className="text-gold-dark">{money(a.deliveryFee)}</strong>
                      </p>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>
      <ParallaxCta />
    </>
  );
}
