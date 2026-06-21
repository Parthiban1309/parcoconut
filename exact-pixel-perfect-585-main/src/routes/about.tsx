import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import farmerImg from "@/assets/farmer-network.jpg";
import factoryImg from "@/assets/factory-processing.jpg";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Stats } from "@/components/site/Stats";
import { CTASection } from "@/components/site/CTASection";
import { storyPillars, certifications, site } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — PAR COCO Products" },
      {
        name: "description",
        content:
          "Our journey since Palani — 38+ years of coconut sourcing, processing and export. Meet the farmer network, quality philosophy and vision behind PAR COCO Products.",
      },
      { property: "og:title", content: "About PAR COCO Products" },
      { property: "og:description", content: "Our journey since Palani — farm to global markets." },
      { property: "og:image", content: "/og-about.jpg" },
    ],
  }),
  component: About,
});

const milestones = [
  { year: "1987", text: "Founded in Palani with a single coconut processing yard." },
  { year: "1998", text: "Built a direct procurement network across Tamil Nadu farms." },
  { year: "2008", text: "Expanded into oil, copra and desiccated coconut processing." },
  { year: "2016", text: "Launched the coir and shell divisions for industrial buyers." },
  { year: "2021", text: "Began structured exports to the Middle East and Europe." },
  { year: "Today", text: "A 250+ team supplying pan-India and growing globally." },
];

function About() {
  return (
    <Layout>
      <PageHero
        eyebrow="About Us"
        title="Our Journey Since Palani"
        description="Three and a half decades of coconut craftsmanship — from a local processing yard to an export-ready manufacturer trusted across continents."
        image={farmerImg}
      />

      <section className="py-16 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="Rooted in the coconut heartland"
              description="PAR COCO Products began in Palani, Tamil Nadu — a region synonymous with coconut cultivation. What started as a modest yard is now an integrated operation processing every part of the coconut for food, horticulture and industry."
            />
            <p className="mt-4 text-muted-foreground">
              Our advantage is simple: we work directly with farmers, control quality at every step, and
              ship with the documentation discipline international buyers expect.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {certifications.map((c) => (
                <span key={c} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-leaf">
                  {c}
                </span>
              ))}
            </div>
          </div>
          <img
            src={factoryImg}
            alt="PAR COCO processing facility"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-[var(--shadow-card)]"
          />
        </div>
      </section>

      <section className="bg-gradient-cream py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading align="center" eyebrow="By the Numbers" title="Built on experience" />
          <div className="mt-10">
            <Stats />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading align="center" eyebrow="Timeline" title="38+ Years of Milestones" />
          <div className="mx-auto mt-12 max-w-3xl">
            {milestones.map((m, i) => (
              <div key={m.year} className="relative flex gap-5 pb-8 last:pb-0">
                <div className="flex flex-col items-center">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-leaf font-display text-sm font-semibold text-primary-foreground">
                    {m.year}
                  </span>
                  {i < milestones.length - 1 && <span className="mt-1 w-px flex-1 bg-border" />}
                </div>
                <div className="pt-2">
                  <p className="text-foreground">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-cream py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="What Drives Us"
            title="From sourcing to export vision"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {storyPillars.map((p) => (
              <div key={p.title} className="rounded-2xl border border-forest/10 bg-card p-6 shadow-[var(--shadow-soft)]">
                <h3 className="font-display text-lg font-semibold text-forest">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="hero" size="lg">
              <Link to="/contact">
                Partner With Us <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <CTASection title="Let's build a coconut supply partnership" description={`Reach our team at ${site.emails.sales} or send an enquiry.`} />
    </Layout>
  );
}
