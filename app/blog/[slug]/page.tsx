import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { site } from "@/config/site";
import { images } from "@/config/images";
import { posts, getPost } from "@/data/blog";
import { getCategory } from "@/data/equipment";
import { getEvent } from "@/data/events";
import { areas } from "@/data/areas";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Blocks } from "@/components/ui/RichText";
import { JsonLd } from "@/components/ui/JsonLd";
import { BlogCard } from "@/components/ui/Cards";
import { ParallaxCta } from "@/components/ui/ParallaxCta";
import { Icon } from "@/components/ui/Icon";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return buildMetadata({ title: post.metaTitle, description: post.description, path: `/blog/${post.slug}`, image: images[post.image], type: "article" });
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const img = images[post.image];
  const date = new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const cats = post.related.categories.map((s) => getCategory(s)).filter((c) => !!c);
  const evs = post.related.events.map((s) => getEvent(s)).filter((e) => !!e);
  const more = posts.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: [img.src],
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <PageHero
        title={post.title}
        image={img}
        crumbs={[
          { label: "Blog", href: "/blog" },
          { label: post.title, href: `/blog/${post.slug}` },
        ]}
      >
        <p className="text-sm text-white/75">
          {post.category} · {date} · {post.readMinutes} min read
        </p>
      </PageHero>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_320px] lg:gap-20">
          <article className="min-w-0 max-w-3xl">
            <p className="font-serif text-2xl leading-relaxed text-ink">{post.description}</p>
            <Blocks blocks={post.body} />
            <div className="mt-12 rounded-[20px] bg-night p-8 text-white">
              <h2 className="text-3xl">Ready to start your list?</h2>
              <p className="mt-3 text-white/70">Build your quote online in minutes — we&apos;ll confirm stock and pricing for your date.</p>
              <Link href="/quote" className="btn btn-gold mt-6">
                Build my quote <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </article>
          <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
            <div>
              <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold">Related equipment</h2>
              <ul className="space-y-2">
                {cats.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/equipment-hire/${c.slug}`} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3 text-sm hover:border-gold">
                      <Icon name={c.icon} className="h-5 w-5 text-gold" /> {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold">Event guides</h2>
              <ul className="space-y-2">
                {evs.map((e) => (
                  <li key={e.slug}>
                    <Link href={`/events/${e.slug}`} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3 text-sm hover:border-gold">
                      <Icon name={e.icon} className="h-5 w-5 text-gold" /> {e.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold">We deliver to</h2>
              <p className="text-sm leading-7">
                {areas.map((a, i) => (
                  <span key={a.slug}>
                    <Link href={`/service-areas/${a.slug}`} className="link-underline hover:text-gold-dark">
                      {a.name}
                    </Link>
                    {i < areas.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-x">
          <h2 className="mb-10 text-center text-4xl">Keep reading</h2>
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:gap-8">
            {more.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <ParallaxCta />
    </>
  );
}
