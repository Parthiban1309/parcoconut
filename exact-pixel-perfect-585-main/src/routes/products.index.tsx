import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import heroImg from "@/assets/division-fresh.jpg";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { ProductCard } from "@/components/site/ProductCard";
import { DivisionIcon } from "@/components/site/DivisionIcon";
import { CTASection } from "@/components/site/CTASection";
import { divisions, products } from "@/data/products";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — Coconut Catalogue | PAR COCO Products" },
      {
        name: "description",
        content:
          "Browse our full coconut catalogue: fresh coconut, copra, coconut oil, desiccated powder, coir fibre, coco peat, shell powder and charcoal — for wholesale and export.",
      },
      { property: "og:title", content: "Coconut Product Catalogue — PAR COCO Products" },
      { property: "og:description", content: "12 products across four divisions for global buyers." },
      { property: "og:image", content: "/og-products.jpg" },
    ],
  }),
  component: Products,
});

const useCases = [
  { id: "all", label: "All" },
  { id: "export", label: "Export" },
  { id: "domestic", label: "Domestic" },
  { id: "industrial", label: "Industrial" },
] as const;

function Products() {
  const [division, setDivision] = useState<string>("all");
  const [useCase, setUseCase] = useState<string>("all");

  const filtered = products.filter(
    (p) =>
      (division === "all" || p.divisionId === division) &&
      (useCase === "all" || p.useCase.includes(useCase as never)),
  );

  return (
    <Layout>
      <PageHero
        eyebrow="Catalogue"
        title="Our Coconut Products"
        description="Twelve products across four divisions — each with specs, MOQs and packaging built for wholesale and export buyers."
        image={heroImg}
      >
        <Button asChild variant="hero" size="lg">
          <Link to="/contact">Request a Quote</Link>
        </Button>
      </PageHero>

      <section className="py-12 sm:py-16">
        <div className="container-page">
          {/* Filters */}
          <div className="flex flex-col gap-4 rounded-2xl border border-forest/10 bg-card p-5 shadow-[var(--shadow-soft)] lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Division:</span>
              <button
                onClick={() => setDivision("all")}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                  division === "all" ? "bg-gradient-leaf text-primary-foreground" : "bg-secondary text-leaf",
                )}
              >
                All
              </button>
              {divisions.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDivision(d.id)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                    division === d.id ? "bg-gradient-leaf text-primary-foreground" : "bg-secondary text-leaf",
                  )}
                >
                  <DivisionIcon name={d.icon} className="h-3.5 w-3.5" />
                  {d.name}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Use:</span>
              {useCases.map((u) => (
                <button
                  key={u.id}
                  onClick={() => setUseCase(u.id)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                    useCase === u.id ? "bg-husk text-primary-foreground" : "bg-secondary text-leaf",
                  )}
                >
                  {u.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="mt-12 text-center text-muted-foreground">No products match these filters.</p>
          )}
        </div>
      </section>

      <CTASection
        title="Need a custom specification?"
        description="We tailor grades, packaging and shipping to your market. Send your requirement."
        primaryLabel="Request a Quote"
      />
      <div className="fixed bottom-20 right-4 z-40 lg:bottom-6">
        <Button asChild variant="hero" size="lg" className="shadow-[var(--shadow-glow)]">
          <Link to="/contact">
            <FileText className="h-4 w-4" /> Request Quote
          </Link>
        </Button>
      </div>
    </Layout>
  );
}
