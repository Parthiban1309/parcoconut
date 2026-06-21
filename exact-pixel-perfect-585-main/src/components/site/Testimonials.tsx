import { useState } from "react";
import { Quote } from "lucide-react";
import { testimonials, type Testimonial } from "@/data/site";
import { cn } from "@/lib/utils";

const tabs: { id: Testimonial["type"]; label: string }[] = [
  { id: "dealer", label: "Dealers" },
  { id: "wholesale", label: "Wholesale Buyers" },
  { id: "export", label: "Export Buyers" },
];

export function Testimonials() {
  const [active, setActive] = useState<Testimonial["type"]>("dealer");
  const items = testimonials.filter((t) => t.type === active);
  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active === t.id
                ? "bg-gradient-leaf text-primary-foreground shadow-[var(--shadow-soft)]"
                : "bg-secondary text-leaf hover:bg-tender/40",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {items.map((t) => (
          <figure
            key={t.name}
            className="rounded-2xl border border-forest/10 bg-card p-6 shadow-[var(--shadow-soft)]"
          >
            <Quote className="h-7 w-7 text-tender" />
            <blockquote className="mt-3 text-foreground">“{t.quote}”</blockquote>
            <figcaption className="mt-4 text-sm">
              <span className="font-semibold text-forest">{t.name}</span>
              <span className="text-muted-foreground">
                {" "}
                — {t.company}, {t.flag ? `${t.flag} ` : ""}
                {t.location}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
