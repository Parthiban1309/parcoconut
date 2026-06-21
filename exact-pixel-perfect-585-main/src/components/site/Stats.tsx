import { Clock, Users, Instagram, MapPin, Container, type LucideIcon } from "lucide-react";
import { stats } from "@/data/site";

const iconMap: Record<string, LucideIcon> = {
  clock: Clock,
  users: Users,
  instagram: Instagram,
  "map-pin": MapPin,
  container: Container,
};

export function Stats({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {stats.map((s) => {
        const Icon = iconMap[s.icon] ?? Clock;
        const dark = variant === "dark";
        return (
          <div
            key={s.label}
            className={
              "leaf-pattern rounded-2xl border p-5 text-center shadow-[var(--shadow-soft)] " +
              (dark
                ? "border-primary-foreground/10 bg-primary-foreground/5"
                : "border-forest/10 bg-card")
            }
          >
            <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-gradient-leaf text-primary-foreground">
              <Icon className="h-5 w-5" />
            </span>
            <div
              className={
                "mt-3 font-display text-xl font-semibold sm:text-2xl " +
                (dark ? "text-primary-foreground" : "text-forest")
              }
            >
              {s.value}
            </div>
            <div className={"mt-1 text-xs " + (dark ? "text-primary-foreground/70" : "text-muted-foreground")}>
              {s.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}
