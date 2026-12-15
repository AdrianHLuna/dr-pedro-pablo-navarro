import type { LucideIcon } from "lucide-react";

interface IconCardListProps {
  items: string[];
  icon: LucideIcon;
}

/**
 * Convierte listas con viñetas (síntomas/causas/factores de riesgo/
 * tratamientos) en una grilla de tarjetas con ícono contextual — nunca
 * `<ul><li>` sin estilo (AGENTS.md §1).
 */
export default function IconCardList({ items, icon: Icon }: IconCardListProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item, i) => (
        <div key={i} className="card-tech flex items-start gap-3 p-4">
          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-sm text-ink">{item}</p>
        </div>
      ))}
    </div>
  );
}
