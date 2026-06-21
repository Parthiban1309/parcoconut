import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, MessageCircle, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navLinks, whatsappLink } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-forest text-primary-foreground">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-leaf">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold leading-none tracking-tight">
            PAR&nbsp;COCO
            <span className="block text-[10px] font-sans font-medium tracking-[0.2em] text-tender">
              PRODUCTS
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
              activeProps={{ className: "bg-primary-foreground/10 text-primary-foreground" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp us">
            <Button variant="whatsapp" size="icon">
              <MessageCircle />
            </Button>
          </a>
          <Button asChild variant="hero">
            <Link to="/contact">Request Quote</Link>
          </Button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-md hover:bg-primary-foreground/10 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-primary-foreground/10 lg:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-primary-foreground/85 hover:bg-primary-foreground/10"
                activeProps={{ className: "bg-primary-foreground/10 text-primary-foreground" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <Button asChild variant="hero" className="mt-2">
              <Link to="/contact" onClick={() => setOpen(false)}>
                Request Quote
              </Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
