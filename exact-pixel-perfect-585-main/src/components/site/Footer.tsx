import { Link } from "@tanstack/react-router";
import { Leaf, Mail, MapPin, Phone, Facebook, Instagram, MessageCircle } from "lucide-react";
import { site, navLinks, certifications, whatsappLink } from "@/data/site";
import { divisions } from "@/data/products";

export function Footer() {
  return (
    <footer className="leaf-pattern border-t border-forest/10 bg-forest text-primary-foreground/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-primary-foreground">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-leaf">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold">PAR COCO Products</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Premium coconut manufacturer & exporter — {site.tagline.toLowerCase()}. Trusted by dealers,
            wholesalers and export buyers worldwide.
          </p>
          <div className="mt-5 flex gap-2">
            <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20">
              <Instagram className="h-4 w-4" />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-9 w-9 place-items-center rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20">
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-primary-foreground">Sitemap</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-primary-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-primary-foreground">Divisions</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {divisions.map((d) => (
              <li key={d.id}>
                <Link to="/products" className="hover:text-primary-foreground">
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {certifications.map((c) => (
              <span key={c} className="rounded-full bg-primary-foreground/10 px-2.5 py-1 text-[11px]">
                {c}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-primary-foreground">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tender" />
              <span>{site.address}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-tender" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-primary-foreground">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-tender" />
              <a href={`mailto:${site.emails.sales}`} className="hover:text-primary-foreground">
                {site.emails.sales}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} PAR COCO Products. All rights reserved.</p>
          <p>Crafted from farm to global markets.</p>
        </div>
      </div>
    </footer>
  );
}
