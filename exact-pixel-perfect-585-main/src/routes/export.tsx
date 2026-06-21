import { createFileRoute } from "@tanstack/react-router";
import { Download, Ship, FileText, ClipboardList, Boxes, Anchor } from "lucide-react";
import containersImg from "@/assets/export-containers.jpg";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ExportMap } from "@/components/site/ExportMap";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Testimonials } from "@/components/site/Testimonials";

export const Route = createFileRoute("/export")({
  head: () => ({
    meta: [
      { title: "Export Division — PAR COCO Products" },
      {
        name: "description",
        content:
          "Countries we serve, our export process and shipping documentation. Send an export inquiry with your preferred Incoterm and target port.",
      },
      { property: "og:title", content: "Export Division — PAR COCO Products" },
      { property: "og:description", content: "Coconut products shipped worldwide, export-ready." },
      { property: "og:image", content: "/og-export.jpg" },
    ],
  }),
  component: ExportPage,
});

const processSteps = [
  { icon: ClipboardList, title: "Enquiry" },
  { icon: Boxes, title: "Sampling" },
  { icon: FileText, title: "Contract" },
  { icon: Boxes, title: "Production" },
  { icon: Ship, title: "Shipping" },
  { icon: FileText, title: "Documentation" },
];

function ExportPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Export Division"
        title="Coconut Products, Shipped Worldwide"
        description="Reliable lead times, export-grade packaging and complete documentation for international buyers."
        image={containersImg}
      >
        <a href="#export-form">
          <Button variant="hero" size="lg">
            Export Inquiry
          </Button>
        </a>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Global Reach"
            title="Countries We Serve"
            description="Served markets shaded by region — hover a country to see the primary product we export there."
          />
          <div className="mt-10">
            <ExportMap />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="husk" size="lg">
              <Download className="h-4 w-4" /> Download Export Catalogue (PDF)
            </Button>
            <a href="#export-form">
              <Button variant="hero" size="lg">
                Export Inquiry
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-gradient-cream py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading align="center" eyebrow="How It Works" title="Our Export Process" />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {processSteps.map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-forest/10 bg-card p-5 text-center shadow-[var(--shadow-soft)]">
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-gradient-leaf text-primary-foreground">
                  <s.icon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-xs font-medium text-husk">Step {i + 1}</p>
                <p className="font-display text-sm font-semibold text-forest">{s.title}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: FileText, title: "Incoterms", text: "FOB, CIF, CFR, EXW and DDP supported per agreement." },
              { icon: Anchor, title: "Ports", text: "Shipping via major Indian ports to your target destination." },
              { icon: Ship, title: "Containers", text: "20ft, 40ft and reefer options to suit your product." },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-forest/10 bg-card p-6 shadow-[var(--shadow-soft)]">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-secondary text-leaf">
                  <c.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-forest">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading align="center" eyebrow="Export Buyers" title="Trusted by International Clients" />
          <div className="mt-10">
            <Testimonials />
          </div>
        </div>
      </section>

      <section id="export-form" className="bg-gradient-cream py-16 sm:py-24">
        <div className="container-page grid items-start gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Export Inquiry"
            title="Tell us your shipping requirement"
            description="Include your preferred Incoterm and target port and our export team will respond with a tailored quote."
          />
          <EnquiryForm variant="export" />
        </div>
      </section>
    </Layout>
  );
}
