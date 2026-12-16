import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardImageHeader from "@/components/CardImageHeader";

export const metadata: Metadata = {
  title: "Cirugías y Procedimientos",
  description: "Catálogo de cirugías y procedimientos de ortopedia, traumatología y columna disponibles en consulta.",
  alternates: { canonical: "/servicios" },
};

/**
 * Índice completo en lista plana (sin agrupar, a diferencia de Enfermedades):
 * imagen a la DERECHA (no izquierda) con chips de Tipo/Duración inline junto
 * al nombre — misma lógica de lista que Enfermedades, distribución distinta
 * dentro del propio sitio y frente al grid de tarjetas de otros sitios.
 */
export default function ServiciosPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-20">
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Servicios" }]} />
      <header className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-ink">Cirugías y procedimientos</h1>
      </header>

      <div className="divide-y divide-border border-y border-border">
        {services.map((service) => (
          <Link
            key={service.id}
            href={`/servicios/${service.slug}`}
            className="flex flex-col-reverse items-start gap-4 py-5 transition-colors hover:bg-muted/60 sm:flex-row sm:items-center sm:gap-5"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-semibold text-ink">{service.name}</h2>
                <span className="border border-primary px-2 py-0.5 text-xs font-medium text-primary">{service.type}</span>
                {service.duration && <span className="text-xs text-muted-foreground">{service.duration}</span>}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
            </div>
            <div className="h-20 w-32 shrink-0 overflow-hidden sm:order-last">
              <CardImageHeader src={service.image} alt={service.name} aspect="16/10" sizes="128px" />
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
