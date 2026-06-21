import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, MapPin, Mail, Phone, ShieldCheck } from "lucide-react";
import heroImg from "@/assets/hero-plantation.jpg";
import farmerImg from "@/assets/farmer-network.jpg";
import factoryImg from "@/assets/factory-processing.jpg";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";
import { Stats } from "@/components/site/Stats";
import { SectionHeading } from "@/components/site/SectionHeading";
import { DivisionIcon } from "@/components/site/DivisionIcon";
import { ProductCard } from "@/components/site/ProductCard";
import { ExportMap } from "@/components/site/ExportMap";
import { Testimonials } from "@/components/site/Testimonials";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { CTASection } from "@/components/site/CTASection";
import { divisions, products, productsByDivision } from "@/data/products";
import { storyPillars, site, whatsappLink } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PAR COCO Products — Premium Coconut Manufacturer & Exporter" },
      {
        name: "description",
        content:
          "Premium coconut products manufacturer & exporter from Palani, India. Fresh coconut, oil, copra, coir and shell products for wholesale and global export buyers.",
      },
      { property: "og:title", content: "PAR COCO Products — Coconut Manufacturer & Exporter" },
      {
        property: "og:description",
        content: "From farm to global markets — bulk & export coconut supply you can trust.",
      },
      { property: "og:image", content: "/og-home.jpg" },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = products.filter((p) =>
    ["tender-coconut", "coconut-oil", "coco-peat-blocks", "charcoal-products"].includes(p.slug),
  );

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest">
        <img src={heroImg} alt="Aerial view of a coconut plantation at sunrise" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="container-page relative flex min-h-[78vh] flex-col justify-center py-20">
          <span className="inline-flex w-fit rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-tender">
            PAR COCO Products
          </span>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] text-primary-foreground sm:text-6xl">
            Premium Coconut Products Manufacturer &amp; Exporter
          </h1>
          <p className="mt-5 max-w-xl text-lg text-primary-foreground/85 sm:text-xl">
            From Farm to Global Markets — fresh coconut, oil, coir and shell products supplied with
            export-grade quality and reliability.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl">
              <Link to="/contact">Request Quote</Link>
            </Button>
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              <Button variant="forestOutline" size="xl" className="w-full sm:w-auto">
                <MessageCircle /> WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Trust banner */}
      <section className="relative z-10 -mt-12 pb-4">
        <div className="container-page">
          <Stats />
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5" /> Figures shown are draft — to be verified with the
            client before publishing.
          </p>
        </div>
      </section>

      {/* About / story */}
      <section className="py-16 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <img
              src={farmerImg}
              alt="Coconut farmer holding freshly harvested coconuts"
              loading="lazy"
              className="blob-mask aspect-square w-full object-cover shadow-[var(--shadow-card)]"
            />
            <div className="absolute -bottom-5 -right-3 rounded-2xl bg-card px-5 py-4 shadow-[var(--shadow-card)] sm:right-6">
              <p className="font-display text-2xl font-semibold text-forest">Since {site.founded}</p>
              <p className="text-xs text-muted-foreground">Rooted in Palani</p>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="The Story of PAR COCO"
              description="From a single processing yard in Palani to a pan-India supply network and growing export brand — built on direct farmer relationships and uncompromising quality."
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {storyPillars.slice(0, 4).map((p) => (
                <div key={p.title} className="rounded-xl border border-forest/10 bg-card p-4">
                  <h3 className="font-display text-base font-semibold text-forest">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.body}</p>
                </div>
              ))}
            </div>
            <Button asChild variant="link" className="mt-4 px-0 text-leaf">
              <Link to="/about">
                Read Our Full Story <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Product categories */}
      <section className="bg-gradient-cream py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Our Divisions"
            title="Four Divisions, One Coconut"
            description="Every part of the coconut is put to use — across food, horticulture and industry."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {divisions.map((d) => (
              <div
                key={d.id}
                className="group overflow-hidden rounded-2xl border border-forest/10 bg-card shadow-[var(--shadow-soft)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={d.image} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute right-3 top-3 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-semibold text-leaf backdrop-blur">
                    {productsByDivision(d.id).length} products
                  </span>
                </div>
                <div className="p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-leaf text-primary-foreground">
                    <DivisionIcon name={d.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-forest">{d.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d.tagline}</p>
                  <Button asChild variant="link" className="mt-2 px-0 text-leaf">
                    <Link to="/products">
                      View Products <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Catalogue"
              title="Popular Products"
              description="A snapshot of what buyers order most. Explore the full catalogue for specs and MOQs."
            />
            <Button asChild variant="outline">
              <Link to="/products">
                All Products <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Factory tour */}
      <section className="bg-forest leaf-pattern py-16 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <SectionHeading
              light
              eyebrow="Factory Tour"
              title="See How We Process, Grade & Pack"
              description="B2B and export buyers commit faster when they can verify factory scale, hygiene and process discipline. Take a closer look before you ever speak to sales."
            />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Direct Farm Procurement", "Quality Inspection", "Grading Process", "Packing Standards"].map(
                (s, i) => (
                  <div key={s} className="flex items-center gap-3 rounded-xl bg-primary-foreground/5 p-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-leaf text-sm font-semibold text-primary-foreground">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-primary-foreground">{s}</span>
                  </div>
                ),
              )}
            </div>
            <Button asChild variant="hero" className="mt-6">
              <Link to="/manufacturing">
                View Manufacturing Facility <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="order-1 lg:order-2">
            <img
              src={factoryImg}
              alt="Workers grading coconuts on the processing floor"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-[var(--shadow-card)]"
            />
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section className="py-16 sm:py-24">
        <div className="container-page grid items-start gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Get a Quote"
              title="Send Us Your Buyer Enquiry"
              description="Tell us your product, quantity and destination. Our team responds fast with pricing, samples and shipping options."
            />
            <ul className="mt-6 space-y-3 text-sm text-foreground">
              {[
                "Direct factory pricing — no middlemen",
                "Export-grade documentation & packaging",
                "Samples available for serious buyers",
                "WhatsApp-first, responsive sales team",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-1 grid h-4 w-4 place-items-center rounded-full bg-leaf text-primary-foreground">
                    ✓
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <EnquiryForm />
        </div>
      </section>

      {/* Export */}
      <section className="bg-gradient-cream py-16 sm:py-24">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Global Reach"
              title="Countries We Serve"
              description="Coconut products shipped worldwide with reliable lead times and full export paperwork."
            />
            <Button asChild variant="hero">
              <Link to="/export">Export Inquiry</Link>
            </Button>
          </div>
          <div className="mt-12">
            <ExportMap />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Trusted Worldwide"
            title="What Our Buyers Say"
            description="Different buyers trust different proof — hear from dealers, wholesalers and export clients."
          />
          <div className="mt-10">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* Contact snapshot */}
      <section className="bg-forest py-16 sm:py-20">
        <div className="container-page grid gap-8 md:grid-cols-3">
          {[
            { icon: MapPin, title: "Visit Us", body: site.address },
            { icon: Phone, title: "Call Us", body: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
            { icon: Mail, title: "Email Us", body: site.emails.sales, href: `mailto:${site.emails.sales}` },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl bg-primary-foreground/5 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-leaf text-primary-foreground">
                <c.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-primary-foreground">{c.title}</h3>
              {c.href ? (
                <a href={c.href} className="mt-1 block text-sm text-primary-foreground/80 hover:text-primary-foreground">
                  {c.body}
                </a>
              ) : (
                <p className="mt-1 text-sm text-primary-foreground/80">{c.body}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}
