import { site, whatsappLink, defaultWhatsappMessage } from "@/config/site";
import { images } from "@/config/images";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/ui/ContactForm";
import { Icon, type IconName } from "@/components/ui/Icon";

export const metadata = buildMetadata({
  title: `Contact Us — Event Hire in ${site.city}`,
  description: `Contact ${site.name} for event and party hire in ${site.city}. Call, WhatsApp or email us, or visit our warehouse showroom.`,
  path: "/contact",
  image: images.networking,
});

export default function ContactPage() {
  const cards: { icon: IconName; title: string; lines: string[]; href?: string; external?: boolean; cta?: string }[] = [
    { icon: "phone", title: "Call us", lines: [site.phoneDisplay], href: `tel:${site.phoneHref}`, cta: "Call now" },
    { icon: "whatsapp", title: "WhatsApp", lines: ["Fastest replies", site.phoneDisplay], href: whatsappLink(defaultWhatsappMessage), external: true, cta: "Start chat" },
    { icon: "mail", title: "Email", lines: [site.email], href: `mailto:${site.email}`, cta: "Send email" },
    {
      icon: "pin",
      title: "Warehouse & showroom",
      lines: [site.address.street, `${site.address.locality}, ${site.address.postalCode}`],
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`,
      external: true,
      cta: "Get directions",
    },
    { icon: "clock", title: "Opening hours", lines: site.hours.map((h) => `${h.days}: ${h.time}`) },
  ];
  const socials: { icon: IconName; label: string; href: string }[] = [
    { icon: "instagram", label: "Instagram", href: site.socials.instagram },
    { icon: "facebook", label: "Facebook", href: site.socials.facebook },
    { icon: "tiktok", label: "TikTok", href: site.socials.tiktok },
  ];

  return (
    <>
      <PageHero title="Contact Us" subtitle="Questions, quotes or a showroom visit — we'd love to hear about your event." image={images.networking} crumbs={[{ label: "Contact", href: "/contact" }]} />

      <section className="section bg-ivory">
        <div className="container-x">
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {cards.map((c) => (
              <StaggerItem key={c.title} className="flex flex-col rounded-[20px] bg-white p-7 shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Icon name={c.icon} />
                </span>
                <h2 className="mt-5 font-sans text-lg font-semibold">{c.title}</h2>
                {c.lines.map((l) => (
                  <p key={l} className="mt-1 break-words text-sm text-muted">
                    {l}
                  </p>
                ))}
                {c.href && (
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-gold-dark"
                  >
                    {c.cta} <Icon name="arrow" className="h-4 w-4" />
                  </a>
                )}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-4">Send a message</p>
            <h2 className="mb-8 text-4xl lg:text-5xl">Tell us about your event</h2>
            <ContactForm />
            <div className="mt-10 flex items-center gap-3">
              <span className="text-sm text-muted">Follow us:</span>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${s.label}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-gold hover:bg-gold"
                >
                  <Icon name={s.icon} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="min-h-[420px] overflow-hidden rounded-[24px] shadow-soft">
            <iframe
              title={`Map showing ${site.name} in ${site.city}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="h-full min-h-[420px] w-full border-0 grayscale-[30%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
