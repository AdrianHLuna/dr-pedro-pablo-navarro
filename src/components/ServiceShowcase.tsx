"use client";

import { useState } from "react";
import Link from "next/link";
import type { MedicalService } from "@/types/schema";
import CardImageHeader from "./CardImageHeader";

interface ServiceShowcaseProps {
  services: MedicalService[];
  featuredId?: string;
}

/**
 * Selector interactivo de servicios: clic en la lista actualiza el panel
 * (imagen + ficha técnica) sin navegar, "Ver ficha completa" navega. El
 * panel muestra duración/anestesia/recuperación como tabla de
 * especificaciones — distinto del panel de solo imagen+descripción ya
 * usado en otros sitios del registro, y coherente con el lenguaje de
 * plano técnico de este sitio.
 */
export default function ServiceShowcase({ services, featuredId }: ServiceShowcaseProps) {
  const initial = services.find((s) => s.id === featuredId) ?? services[0];
  const [active, setActive] = useState(initial);

  const specs = [
    { label: "Tipo", value: active.type },
    { label: "Duración", value: active.duration },
    { label: "Anestesia", value: active.anesthesiaType },
    { label: "Recuperación", value: active.recoveryTime },
  ].filter((s) => s.value);

  return (
    <div className="grid gap-0 border border-border md:grid-cols-[1fr_1.3fr]">
      <ul className="divide-y divide-border border-b border-border md:border-b-0 md:border-r">
        {services.map((service) => {
          const isActive = service.id === active.id;
          return (
            <li key={service.id}>
              <button
                type="button"
                onClick={() => setActive(service)}
                className={`block w-full px-5 py-4 text-left text-sm transition-colors ${
                  isActive ? "bg-ink text-ink-foreground" : "hover:bg-muted"
                }`}
              >
                <span className="font-medium">{service.name}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div key={active.id} className="animate-panel-in">
        <CardImageHeader src={active.image} alt={active.name} aspect="16/10" sizes="(max-width: 768px) 100vw, 55vw" />
        <div className="p-6">
          <h3 className="font-heading text-xl font-semibold text-ink">{active.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{active.description}</p>

          {specs.length > 0 && (
            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-border py-4 text-sm">
              {specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd className="font-medium text-ink">{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <Link
            href={`/servicios/${active.slug}`}
            className="mt-5 inline-flex items-center gap-2 border border-primary bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Ver ficha completa
          </Link>
        </div>
      </div>
    </div>
  );
}
