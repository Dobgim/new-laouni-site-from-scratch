import { site } from "@/config/site";
import { images } from "@/config/images";
import { events } from "@/data/events";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { EventCard } from "@/components/ui/Cards";
import { ParallaxCta } from "@/components/ui/ParallaxCta";

export const metadata = buildMetadata({
  title: `Events We Do in ${site.city}`,
  description: `Event hire for weddings, corporate events, birthdays, golf days, festivals, conferences and full event planning in ${site.city}.`,
  path: "/events",
  image: images.galaHall,
});

export default function EventsPage() {
  return (
    <>
      <PageHero
        title="Events We Do"
        subtitle={`From intimate birthdays to festivals for thousands — here's how we help hosts across ${site.city}.`}
        image={images.galaHall}
        crumbs={[{ label: "Events We Do", href: "/events" }]}
      />
      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="Event types" title="Choose your occasion" text="Each event type has its own guide to what we supply, a recommended package and answers to common questions." />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {events.map((e) => (
              <StaggerItem key={e.slug}>
                <EventCard ev={e} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <ParallaxCta />
    </>
  );
}
