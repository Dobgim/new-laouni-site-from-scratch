import Image from "next/image";
import Link from "next/link";
import { images } from "@/config/images";
import type { Category } from "@/data/equipment";
import type { Post } from "@/data/blog";
import type { EventType } from "@/data/events";
import { Icon } from "./Icon";

export function CategoryCard({ cat }: { cat: Category }) {
  const img = images[cat.image];
  return (
    <Link href={`/equipment-hire/${cat.slug}`} className="card group block h-full transition-shadow duration-500 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={img.src} alt={`${cat.name} — ${img.alt}`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="zoom-img object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-gold">
          <Icon name={cat.icon} />
        </span>
      </div>
      <div className="p-6 lg:p-7">
        <h3 className="text-2xl text-ink">{cat.name}</h3>
        <p className="mt-2 text-[0.95rem] text-muted">{cat.blurb}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-dark">
          View {cat.name.toLowerCase()} <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function EventCard({ ev }: { ev: EventType }) {
  const img = images[ev.image];
  return (
    <Link href={`/events/${ev.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[20px] bg-night text-white shadow-soft">
      <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="zoom-img object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-7">
        <Icon name={ev.icon} className="mb-3 h-6 w-6 text-gold" />
        <h3 className="text-[1.7rem]">{ev.name}</h3>
        <p className="mt-2 text-sm text-white/75">{ev.blurb}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold">
          Explore <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function BlogCard({ post }: { post: Post }) {
  const img = images[post.image];
  const date = new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <Link href={`/blog/${post.slug}`} className="card group flex h-full flex-col transition-shadow duration-500 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="zoom-img object-cover" />
        <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink">{post.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">
          {date} · {post.readMinutes} min read
        </p>
        <h3 className="mt-3 text-[1.45rem] leading-snug text-ink">{post.title}</h3>
        <p className="mt-3 line-clamp-3 text-[0.95rem] text-muted">{post.description}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-gold-dark">
          Read article <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
