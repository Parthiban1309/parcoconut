import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, MessageCircle, Facebook, Instagram } from "lucide-react";
import containersImg from "@/assets/export-containers.jpg";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { site, whatsappLink } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — PAR COCO Products" },
      {
        name: "description",
        content:
          "Contact PAR COCO Products in Palani, India. WhatsApp, sales & export emails, factory address, working hours and a buyer enquiry form.",
      },
      { property: "og:title", content: "Contact PAR COCO Products" },
      { property: "og:description", content: "Get pricing, samples and shipping options fast." },
      { property: "og:image", content: "/og-contact.jpg" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <Layout>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk Coconut"
        description="Reach us on WhatsApp, by email or in person at our Palani facility. We respond fast to serious buyers."
        image={containersImg}
      />

      <section className="py-16 sm:py-24">
        <div className="container-page grid items-start gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Reach Us"
              title="Multiple ways to connect"
              description="Choose whatever's quickest for you — our sales and export teams are ready to help."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-forest/10 bg-card p-5 shadow-[var(--shadow-soft)]">
                <MapPin className="h-5 w-5 text-leaf" />
                <h3 className="mt-3 font-display text-base font-semibold text-forest">Factory Address</h3>
                <p className="mt-1 text-sm text-muted-foreground">{site.address}</p>
              </div>
              <div className="rounded-2xl border border-forest/10 bg-card p-5 shadow-[var(--shadow-soft)]">
                <Phone className="h-5 w-5 text-leaf" />
                <h3 className="mt-3 font-display text-base font-semibold text-forest">Phone & WhatsApp</h3>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm text-muted-foreground hover:text-leaf">
                  {site.phone}
                </a>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm text-[oklch(0.55_0.15_150)]">
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </a>
              </div>
              <div className="rounded-2xl border border-forest/10 bg-card p-5 shadow-[var(--shadow-soft)]">
                <Mail className="h-5 w-5 text-leaf" />
                <h3 className="mt-3 font-display text-base font-semibold text-forest">Email</h3>
                <ul className="mt-1 space-y-0.5 text-sm text-muted-foreground">
                  <li><a className="hover:text-leaf" href={`mailto:${site.emails.sales}`}>{site.emails.sales}</a></li>
                  <li><a className="hover:text-leaf" href={`mailto:${site.emails.exports}`}>{site.emails.exports}</a></li>
                  <li><a className="hover:text-leaf" href={`mailto:${site.emails.info}`}>{site.emails.info}</a></li>
                </ul>
              </div>
              <div className="rounded-2xl border border-forest/10 bg-card p-5 shadow-[var(--shadow-soft)]">
                <Clock className="h-5 w-5 text-leaf" />
                <h3 className="mt-3 font-display text-base font-semibold text-forest">Working Hours</h3>
                <p className="mt-1 text-sm text-muted-foreground">{site.hours}</p>
                <div className="mt-3 flex gap-2">
                  <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-8 w-8 place-items-center rounded-full bg-secondary text-leaf">
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-8 w-8 place-items-center rounded-full bg-secondary text-leaf">
                    <Instagram className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-forest/10 shadow-[var(--shadow-soft)]">
              <iframe
                title="PAR COCO Products location"
                src="https://www.google.com/maps?q=Palani,Tamil%20Nadu,India&output=embed"
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:sticky lg:top-24">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </Layout>
  );
}
