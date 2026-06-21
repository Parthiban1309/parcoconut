import { Sprout, Factory, Layers, Flame, type LucideIcon } from "lucide-react";
import type { Division } from "@/data/products";

const map: Record<Division["icon"], LucideIcon> = {
  sprout: Sprout,
  factory: Factory,
  spool: Layers,
  flame: Flame,
};

export function DivisionIcon({ name, className }: { name: Division["icon"]; className?: string }) {
  const Icon = map[name] ?? Sprout;
  return <Icon className={className} />;
}
