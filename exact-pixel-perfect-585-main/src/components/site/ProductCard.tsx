import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDivision, type Product } from "@/data/products";
import { whatsappLink } from "@/data/site";

export function ProductCard({ product }: { product: Product }) {
  const division = getDivision(product.divisionId);
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-card shadow-[var(--shadow-soft)] transition-all hover:-translate-y-1 hover:border-leaf/40 hover:shadow-[var(--shadow-card)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={division?.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-semibold text-leaf backdrop-blur">
          {division?.name}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold text-forest">{product.name}</h3>
        <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{product.teaser}</p>
        <div className="mt-4 flex items-center gap-2">
          <Button asChild size="sm" variant="hero" className="flex-1">
            <Link to="/products/$slug" params={{ slug: product.slug }}>
              View Details <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <a
            href={whatsappLink(`Hi PAR COCO, I'd like to enquire about ${product.name}.`)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
          >
            <Button size="icon" variant="whatsapp">
              <MessageCircle />
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
