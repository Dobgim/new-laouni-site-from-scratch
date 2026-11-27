import { site } from "@/config/site";
import { images } from "@/config/images";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Blocks } from "@/components/ui/RichText";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal information.`,
  path: "/privacy-policy",
  image: images.weddingLongTable,
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" image={images.weddingLongTable} crumbs={[{ label: "Privacy Policy", href: "/privacy-policy" }]} />
      <section className="bg-white py-16 lg:py-24">
        <div className="container-x max-w-3xl">
          <p className="text-sm text-muted">Template — have this reviewed for your business (e.g. for POPIA compliance) before going live.</p>
          <Blocks
            blocks={[
              { type: "h2", text: "Who we are" },
              { type: "p", text: `${site.name} ("we", "us") provides event and party hire services in ${site.city}, ${site.country}. You can contact us at ${site.email} or ${site.phoneDisplay}.` },
              { type: "h2", text: "What we collect" },
              { type: "ul", items: ["Details you send us: your name, phone number, email address, event date, venue and the items in your quote.", "Messages you send us by WhatsApp, email or phone.", "Basic technical data such as browser type and pages visited, if analytics are enabled."] },
              { type: "h2", text: "How we use it" },
              { type: "ul", items: ["To prepare quotes, confirm bookings and deliver your order.", "To contact you about your event.", "To improve our website and services."] },
              { type: "p", text: "We do not sell your personal information. We share it only with service providers who help us run our business (for example payment and messaging providers), and only as needed." },
              { type: "h2", text: "Your saved quote" },
              { type: "p", text: "The quote builder saves your items in your own browser (local storage) so they are not lost while you browse. This stays on your device and is not sent to us until you choose to send your quote." },
              { type: "h2", text: "Your rights" },
              { type: "p", text: `You may ask to see, correct or delete the personal information we hold about you. Email ${site.email}.` },
              { type: "h2", text: "Changes" },
              { type: "p", text: "We may update this policy from time to time. The latest version is always on this page. See also our [terms and conditions](/terms-and-conditions)." },
            ]}
          />
        </div>
      </section>
    </>
  );
}
