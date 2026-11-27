import { site } from "@/config/site";
import { images } from "@/config/images";
import { posts } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { BlogIndex } from "@/components/ui/BlogIndex";
import { ParallaxCta } from "@/components/ui/ParallaxCta";

export const metadata = buildMetadata({
  title: "Event Planning Blog — Tips, Guides & Checklists",
  description: `Event planning tips from ${site.name}: how many chairs and tables you need, stretch tents vs marquees, wedding hire checklists and more.`,
  path: "/blog",
  image: images.weddingTableFlowers,
});

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero
        title="The Event Planning Blog"
        subtitle="Practical guides, checklists and ideas from the team who set up hundreds of events a year."
        image={images.weddingTableFlowers}
        crumbs={[{ label: "Blog", href: "/blog" }]}
      />
      <section className="section bg-ivory">
        <div className="container-x">
          <BlogIndex posts={sorted} />
        </div>
      </section>
      <ParallaxCta />
    </>
  );
}
