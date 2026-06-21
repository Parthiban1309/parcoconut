import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ProductCard } from "@/components/site/ProductCard";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { DivisionIcon } from "@/components/site/DivisionIcon";
import { getProduct, getDivision, productsByDivision } from "@/data/products";
import { whatsappLink } from "@/data/site";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    const division = p ? getDivision(p.divisionId) : undefined;
    return {
      meta: p
        ? [
            { title: `${p.name} — ${division?.name} | PAR COCO Products` },
            { name: "description", content: p.description },
            { property: "og:title", content: `${p.name} — PAR COCO Products` },
            { property: "og:description", content: p.teaser },
            { property: "og:image", content: division?.image ?? "/og-products.jpg" },
          ]
        : [{ title: "Product — PAR COCO Products" }],
    };
  },
  notFoundComponent: () => (
    <Layout>
      <div className="container-page py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-forest">Product not found</h1>
        <p className="mt-3 text-muted-foreground">This product may have moved or been renamed.</p>
        <Button asChild variant="hero" className="mt-6">
          <Link to="/products">Back to Products</Link>
        </Button>
      </div>
    </Layout>
  ),
  errorComponent: () => (
    <Layout>
      <div className="container-page py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-forest">Couldn't load this product</h1>
        <Button asChild variant="hero" className="mt-6">
          <Link to="/products">Back to Products</Link>
        </Button>
      </div>
    </Layout>
  ),
  component: ProductDetail,
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const division = getDivision(product.divisionId);
  const related = productsByDivision(product.divisionId).filter((p) => p.slug !== product.slug);

  return (
    <Layout>
      <div className="border-b border-forest/10 bg-card">
        <div className="container-page py-4">
          <Button asChild variant="link" className="px-0 text-leaf">
            <Link to="/products">
              <ArrowLeft className="h-4 w-4" /> Back to Products
            </Link>
          </Button>
        </div>
      </div>

      <section className="py-12 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <img
              src={division?.image}
              alt={product.name}
              className="aspect-square w-full rounded-2xl object-cover shadow-[var(--shadow-card)]"
            />
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <img
                  key={i}
                  src={division?.image}
                  alt={`${product.name} view ${i + 1}`}
                  loading="lazy"
                  className="aspect-square w-full rounded-xl object-cover opacity-90"
                />
              ))}
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-leaf">
              <DivisionIcon name={division?.icon ?? "sprout"} className="h-3.5 w-3.5" />
              {division?.name}
            </span>
            <h1 className="mt-4 font-display text-3xl font-semibold text-forest sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-muted-foreground">{product.description}</p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-forest/10">
              <table className="w-full text-sm">
                <tbody>
                  {product.specs.map((s: { label: string; value: string }, i: number) => (
                    <tr key={s.label} className={i % 2 ? "bg-card" : "bg-secondary/40"}>
                      <td className="px-4 py-2.5 font-medium text-forest">{s.label}</td>
                      <td className="px-4 py-2.5 text-right text-foreground">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="mt-6 font-display text-lg font-semibold text-forest">Applications</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {product.applications.map((a: string) => (
                <li key={a} className="flex items-center gap-2 text-sm text-foreground">
                  <Check className="h-4 w-4 text-leaf" /> {a}
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl bg-secondary/50 p-4 text-sm">
              <span className="font-semibold text-forest">Packaging & Shipping: </span>
              <span className="text-muted-foreground">{product.packaging}</span>
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <a
                href={whatsappLink(`Hi PAR COCO, I'd like to enquire about ${product.name}.`)}
                target="_blank"
                rel="noreferrer"
              >
                <Button variant="whatsapp" size="lg" className="w-full sm:w-auto">
                  <MessageCircle /> Quick WhatsApp Enquiry
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-cream py-16">
        <div className="container-page grid items-start gap-10 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Enquire"
            title={`Request a quote for ${product.name}`}
            description="This product is pre-selected for you. Add your quantity and destination and we'll respond fast."
          />
          <EnquiryForm defaultProduct={product.name} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16">
          <div className="container-page">
            <SectionHeading eyebrow="Same Division" title={`More from ${division?.name}`} />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
