import { site } from "@/config/site";
import { images } from "@/config/images";
import { gallery } from "@/data/gallery";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Gallery } from "@/components/ui/Gallery";
import { ParallaxCta } from "@/components/ui/ParallaxCta";

export const metadata = buildMetadata({
  title: `Event Gallery — Weddings, Corporate & Parties in ${site.city}`,
  description: `Photos of weddings, corporate functions, parties and festivals we've supplied in ${site.city}: tents, décor, furniture, staging and lighting.`,
  path: "/gallery",
  image: images.weddingDrapedHall,
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="A look at some of the weddings, launches, parties and festivals we've helped bring to life."
        image={images.weddingDrapedHall}
        crumbs={[{ label: "Gallery", href: "/gallery" }]}
      />
      <section className="section bg-white">
        <div className="container-x">
          <Gallery items={gallery} filters columns="columns-2 md:columns-3 xl:columns-4" />
        </div>
      </section>
      <ParallaxCta />
    </>
  );
}
