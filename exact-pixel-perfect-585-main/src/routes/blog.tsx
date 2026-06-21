import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import heroImg from "@/assets/farmer-network.jpg";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { blogPosts } from "@/data/site";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Coconut Industry Insights | PAR COCO Products" },
      {
        name: "description",
        content:
          "Export guides, product deep-dives and industry insights on coconut oil, coir, coco peat, charcoal and global coconut trade from PAR COCO Products.",
      },
      { property: "og:title", content: "Coconut Industry Blog — PAR COCO Products" },
      { property: "og:description", content: "Export guides and insights for coconut buyers." },
      { property: "og:image", content: "/og-blog.jpg" },
    ],
  }),
  component: Blog,
});

const categories = ["All", "Industry Insights", "Export Guides", "Product Deep-Dives", "Factory Updates"];

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

function Blog() {
  const [featured, ...rest] = blogPosts;
  return (
    <Layout>
      <PageHero
        eyebrow="Blog"
        title="Coconut Insights & Export Guides"
        description="Practical knowledge for buyers — from grading coconut oil to understanding Incoterms and growing demand."
        image={heroImg}
      />

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <span
                key={c}
                className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-leaf"
              >
                {c}
              </span>
            ))}
          </div>

          {/* Featured */}
          <article className="mt-10 grid overflow-hidden rounded-2xl border border-forest/10 bg-card shadow-[var(--shadow-card)] lg:grid-cols-2">
            <img src={heroImg} alt={featured.title} className="h-full min-h-64 w-full object-cover" />
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <span className="w-fit rounded-full bg-tender/40 px-2.5 py-1 text-xs font-semibold text-leaf">
                {featured.category}
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold text-forest sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-muted-foreground">{featured.excerpt}</p>
              <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                <span>{fmt(featured.date)}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {featured.readTime}
                </span>
              </div>
              <Button variant="link" className="mt-3 w-fit px-0 text-leaf">
                Read Article <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </article>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-card shadow-[var(--shadow-soft)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={heroImg} alt={post.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="w-fit rounded-full bg-tender/40 px-2.5 py-1 text-[11px] font-semibold text-leaf">
                    {post.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-forest">{post.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{post.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{fmt(post.date)}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {post.readTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest leaf-pattern py-14">
        <div className="container-page flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-2xl font-semibold text-primary-foreground">
              Need this product? Request a quote.
            </h2>
            <p className="mt-1 text-primary-foreground/80">Turn insight into an order with our team.</p>
          </div>
          <Button asChild variant="hero" size="lg">
            <Link to="/contact">Request a Quote</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
