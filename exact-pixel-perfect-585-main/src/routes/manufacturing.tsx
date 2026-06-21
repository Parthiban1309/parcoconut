import { createFileRoute, Link } from "@tanstack/react-router";
import { PlayCircle, ShieldCheck, Package, Truck, Microscope, Sprout, Boxes } from "lucide-react";
import factoryImg from "@/assets/factory-processing.jpg";
import heroImg from "@/assets/hero-plantation.jpg";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CTASection } from "@/components/site/CTASection";
import { certifications } from "@/data/site";

export const Route = createFileRoute("/manufacturing")({
  head: () => ({
    meta: [
      { title: "Manufacturing Facility — PAR COCO Products" },
      {
        name: "description",
        content:
          "Tour the PAR COCO manufacturing facility: procurement, inspection, grading, processing, packing and dispatch — built for buyers who verify before they order.",
      },
      { property: "og:title", content: "Manufacturing Facility — PAR COCO Products" },
      { property: "og:description", content: "Factory-floor transparency for serious buyers." },
      { property: "og:image", content: "/og-manufacturing.jpg" },
    ],
  }),
  component: Manufacturing,
});

const steps = [
  { icon: Sprout, title: "Procurement", text: "Direct sourcing from our trusted farmer network." },
  { icon: Microscope, title: "Inspection", text: "Incoming raw-material quality checks on every batch." },
  { icon: Boxes, title: "Grading", text: "Sorting and grading to consistent export standards." },
  { icon: ShieldCheck, title: "Processing", text: "Hygienic oil, desiccation and coir/shell lines." },
  { icon: Package, title: "Packing", text: "Export-grade packaging proof and labelling." },
  { icon: Truck, title: "Dispatch", text: "Container loading and on-time outbound logistics." },
];

function Manufacturing() {
  return (
    <Layout>
      <PageHero
        eyebrow="Manufacturing"
        title="Inside Our Facility"
        description="The dedicated, expanded factory tour — for buyers who want deep verification before placing large orders."
        image={heroImg}
      />

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl shadow-[var(--shadow-card)]">
            <img src={factoryImg} alt="Processing floor" className="aspect-video w-full object-cover" />
            <div className="absolute inset-0 grid place-items-center bg-forest/35">
              <span className="flex items-center gap-2 rounded-full bg-card/90 px-5 py-3 font-medium text-forest backdrop-blur">
                <PlayCircle className="h-6 w-6 text-leaf" /> Drone & factory tour video
              </span>
            </div>
            <span className="absolute bottom-4 left-4 rounded-md bg-husk/90 px-2.5 py-1 text-xs font-medium text-primary-foreground">
              Client media to be added
            </span>
          </div>
        </div>
      </section>

      <section className="bg-gradient-cream py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Process"
            title="From Husk to Container"
            description="A disciplined, step-by-step workflow that keeps quality consistent at scale."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-forest/10 bg-card p-6 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-leaf text-primary-foreground">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm text-husk">Step {i + 1}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-forest">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Quality Assurance"
              title="Verification you can trust"
              description="Storage yard capacity, machinery and compliance documentation — available for serious buyers who want full transparency."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {certifications.map((c) => (
                <span key={c} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-leaf">
                  {c}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Button asChild variant="hero" size="lg">
                <Link to="/contact">Schedule a Visit</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/export">Talk to Our Export Team</Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { k: "Integrated", v: "Single-campus operation" },
              { k: "Storage", v: "Bulk raw-material yards" },
              { k: "Capacity", v: "Container-scale output" },
              { k: "Compliance", v: "Export documentation" },
            ].map((x) => (
              <div key={x.k} className="rounded-2xl border border-forest/10 bg-card p-5 text-center shadow-[var(--shadow-soft)]">
                <p className="font-display text-lg font-semibold text-forest">{x.k}</p>
                <p className="mt-1 text-xs text-muted-foreground">{x.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Want to verify before you order?" description="Schedule a factory visit or request our compliance documents." primaryLabel="Schedule a Visit" />
    </Layout>
  );
}
