import { Globe } from "lucide-react";
import { exportRegions } from "@/data/site";

export function ExportMap() {
  const total = exportRegions.reduce((n, r) => n + r.countries.length, 0);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="relative overflow-hidden rounded-2xl border border-forest/10 bg-gradient-leaf p-8 text-primary-foreground shadow-[var(--shadow-card)]">
        <div className="leaf-pattern absolute inset-0 opacity-40" />
        <div className="relative">
          <Globe className="h-10 w-10 text-tender" />
          <p className="mt-4 font-display text-4xl font-semibold">{total}+ Countries</p>
          <p className="mt-2 max-w-sm text-primary-foreground/85">
            Served across the Middle East, South-East Asia, Europe, Africa and the Americas — with
            export-grade documentation on every shipment.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {exportRegions.flatMap((r) => r.countries).map((c) => (
              <span
                key={c.name}
                title={`${c.name} — ${c.product}`}
                className="cursor-default rounded-full bg-primary-foreground/15 px-3 py-1.5 text-sm transition-colors hover:bg-primary-foreground/25"
              >
                <span className="mr-1.5">{c.flag}</span>
                {c.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {exportRegions.map((r) => (
          <div
            key={r.region}
            className="rounded-2xl border border-forest/10 bg-card p-5 shadow-[var(--shadow-soft)]"
          >
            <h3 className="font-display text-base font-semibold text-forest">{r.region}</h3>
            <ul className="mt-3 space-y-2">
              {r.countries.map((c) => (
                <li key={c.name} className="flex items-start justify-between gap-3 text-sm">
                  <span className="text-foreground">
                    <span className="mr-1.5">{c.flag}</span>
                    {c.name}
                  </span>
                  <span className="text-right text-xs text-muted-foreground">{c.product}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
