import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/data/site";

export function CTASection({
  title = "Ready to source premium coconut products?",
  description = "Tell us what you need and our team will send pricing, samples and shipping options.",
  primaryLabel = "Request a Quote",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="bg-forest leaf-pattern">
      <div className="container-page py-16 text-center sm:py-20">
        <h2 className="mx-auto max-w-2xl text-3xl font-semibold text-primary-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">{description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild variant="hero" size="xl">
            <Link to="/contact">{primaryLabel}</Link>
          </Button>
          <a href={whatsappLink()} target="_blank" rel="noreferrer">
            <Button variant="forestOutline" size="xl">
              <MessageCircle /> Chat on WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
