import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { images } from "@/config/images";
import { categories, getCategory } from "@/data/equipment";
import { getPost } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { CategoryCard, BlogCard } from "@/components/ui/Cards";
import { FaqSection } from "@/components/ui/FaqSection";
import { ParallaxCta } from "@/components/ui/ParallaxCta";
import { ProductGrid } from "@/components/quote/ProductGrid";
import { Icon } from "@/components/ui/Icon";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = getCategory((await params).category);
  if (!cat) return {};
  return buildMetadata({ title: cat.metaTitle, description: cat.metaDescription, path: `/equipment-hire/${cat.slug}`, image: images[cat.image] });
}

export default async function CategoryPage({ params }: Props) {
  const cat = getCategory((await params).category);
  if (!cat) notFound();
  const related = cat.related.map((s) => getCategory(s)).filter((c) => !!c);
  const relatedPosts = cat.relatedPosts.map((s) => getPost(s)).filter((p) => !!p);

  return (
    <>
      <PageHero
        title={cat.heroTitle}
        subtitle={cat.blurb}
        image={images[cat.image]}
        crumbs={[
          { label: "Equipment Hire", href: "/equipment-hire" },
          { label: cat.name, href: `/equipment-hire/${cat.slug}` },
        ]}
      >
        <a href="#products" className="btn btn-gold">
          Browse items <Icon name="arrow" className="h-4 w-4" />
        </a>
        <Link href="/quote" className="btn btn-outline-light">
          View my quote
        </Link>
      </PageHero>

      <section className="bg-white py-16 lg:py-20">
        <Reveal className="container-x max-w-4xl text-center">
          <p className="eyebrow mb-5 justify-center">{cat.name}</p>
          <p className="font-serif text-2xl leading-relaxed text-ink sm:text-3xl">{cat.intro}</p>
        </Reveal>
      </section>

      <section id="products" className="scroll-mt-24 bg-ivory py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Hire items" title={`${cat.name} catalogue`} align="left" text="Add items to your quote and adjust quantities any time. Your quote is saved as you browse." />
          <ProductGrid products={cat.items} categoryName={cat.name} />
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Planning tips" title="Good to know" />
          <Stagger className="grid gap-6 lg:grid-cols-3">
            {cat.tips.map((t) => (
              <StaggerItem key={t.q} className="rounded-[20px] border border-line p-8">
                <Icon name="info" className="h-7 w-7 text-gold" />
                <h3 className="mt-5 text-2xl">{t.q}</h3>
                <p className="mt-3 text-muted">{t.a}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-10 text-center text-muted">
            Want exact numbers?{" "}
            <Link href="/quote#calculator" className="link-underline font-semibold text-gold-dark">
              Use our guest calculator
            </Link>
          </p>
        </div>
      </section>

      <FaqSection items={cat.faqs} title={`${cat.name} FAQs`} bg="bg-ivory" />

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="You may also need" title="Related categories" />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {related.map((c) => (
              <StaggerItem key={c.slug}>
                <CategoryCard cat={c} />
              </StaggerItem>
            ))}
          </Stagger>
          {relatedPosts.length > 0 && (
            <>
              <h2 className="mb-8 mt-20 text-3xl lg:text-4xl">Helpful reading</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {relatedPosts.map((p) => (
                  <BlogCard key={p.slug} post={p} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <ParallaxCta title={`Need ${cat.name.toLowerCase()} for your event?`} image={images[cat.image]} />
    </>
  );
}
