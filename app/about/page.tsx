import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { images } from "@/config/images";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { ParallaxCta, ParallaxDivider } from "@/components/ui/ParallaxCta";
import { Icon, type IconName } from "@/components/ui/Icon";

export const metadata = buildMetadata({
  title: `About Us — Event Hire Specialists in ${site.city}`,
  description: `Meet ${site.name}: a ${site.city} event hire company with a warehouse of premium stock, a professional setup crew and a passion for unforgettable events.`,
  path: "/about",
  image: images.warehouse,
});

/** Team — replace with your real people and photos (put photos in /public/images/team/). */
const team = [
  { name: "Your Name", role: "Founder & Director" },
  { name: "Team Member", role: "Head of Operations" },
  { name: "Team Member", role: "Lead Event Stylist" },
  { name: "Team Member", role: "Client Coordinator" },
];

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "heart", title: "Care", text: "We treat every event like it's our own family's celebration." },
  { icon: "clock", title: "Reliability", text: "On time, every time — because events don't get a second take." },
  { icon: "sparkle", title: "Quality", text: "Premium stock, cleaned and checked after every single use." },
  { icon: "shield", title: "Honesty", text: "Clear prices, clear terms, and straight answers on WhatsApp." },
];

export default function AboutPage() {
  const years = new Date().getFullYear() - site.foundedYear;
  return (
    <>
      <PageHero
        title="Our Story"
        subtitle={`Since ${site.foundedYear}, we've helped hosts across ${site.city} turn ordinary spaces into unforgettable events.`}
        image={images.weddingTentDining}
        crumbs={[{ label: "About Us", href: "/about" }]}
      />

      <section className="section bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[24px] shadow-soft">
            <Image src={images.weddingCandles.src} alt={images.weddingCandles.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow mb-4">Who we are</p>
            <h2 className="text-4xl lg:text-5xl">From a handful of chairs to {site.stats[1].value.toLocaleString("en-US")}+ items</h2>
            <div className="mt-6 space-y-5 text-lg text-muted">
              <p>
                {site.name} started with a simple idea: event hire should feel as premium as the events it serves. No tired linen, no late trucks, no surprise fees.
              </p>
              <p>
                {years}+ years later we run a full warehouse in {site.city}, our own delivery fleet and a trained crew who install everything from stretch tents to stages — still with the same obsession for detail.
              </p>
              <p className="text-sm italic">[Replace this story with your own — edit app/about/page.tsx]</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-night py-20 text-white lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow mb-4">Our mission</p>
            <p className="font-serif text-3xl leading-snug lg:text-4xl">
              To make planning effortless and events unforgettable — with beautiful stock, honest pricing and a team you can rely on.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-6">
            {site.stats.map((s) => (
              <Reveal key={s.label} className="border-l border-gold/40 pl-5">
                <p className="font-serif text-4xl text-gold lg:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-sm text-white/60">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="Our team" title="The people behind your event" text="Placeholder cards — add your team's real names, roles and photos." />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((t, i) => (
              <StaggerItem key={i} className="card text-center">
                <div className="flex aspect-square items-center justify-center bg-gradient-to-br from-line to-ivory">
                  <div className="text-center text-muted">
                    <Icon name="users" className="mx-auto h-12 w-12 text-gold/60" />
                    <p className="mt-3 text-xs uppercase tracking-[0.2em]">Team photo</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl">{t.name}</h3>
                  <p className="text-sm text-muted">{t.role}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <ParallaxDivider image={images.warehouse} caption="Our stock, our trucks, our crew." />

      <section className="section bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow mb-4">Our stock & warehouse</p>
            <h2 className="text-4xl lg:text-5xl">Everything is ours — and it shows</h2>
            <p className="mt-6 text-lg text-muted">
              Because we own our stock, we control its quality. Every chair is wiped, every glass is machine-washed and polished, every cloth is laundered and pressed — then wrapped and counted before it leaves.
            </p>
            <ul className="mt-6 space-y-3">
              {["Dedicated wash bay for crockery & glassware", "In-house laundry for linen", "Own delivery trucks", "Showroom visits by appointment"].map((x) => (
                <li key={x} className="flex gap-3">
                  <Icon name="check" className="mt-0.5 h-5 w-5 text-gold" /> {x}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-outline-dark mt-8">
              Book a showroom visit
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[20px]">
              <Image src={images.warehouseAisle.src} alt={images.warehouseAisle.alt} fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-[20px]">
              <Image src={images.weddingRoundTable.src} alt={images.weddingRoundTable.alt} fill sizes="25vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="Our values" title="What we stand for" />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <StaggerItem key={v.title} className="rounded-[20px] bg-white p-8 shadow-soft">
                <Icon name={v.icon} className="h-8 w-8 text-gold" />
                <h3 className="mt-5 text-2xl">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <ParallaxCta />
    </>
  );
}
