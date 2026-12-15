import Link from "next/link";
import type { Metadata } from "next";
import { symptoms } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Síntomas",
  description: "Guía de síntomas frecuentes de ortopedia, traumatología y columna, y cuándo acudir a consulta médica.",
  alternates: { canonical: "/sintomas" },
};

/**
 * Índice en 2 columnas sin imagen (a diferencia de Enfermedades/Servicios,
 * que sí llevan miniatura) — renglones compactos tipo "índice de
 * expediente", consistente con el ritmo denso que ya usa Síntomas en Home
 * pero sin repetir exactamente la misma fila con imagen.
 */
export default function SintomasPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-20">
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Síntomas" }]} />
      <header className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-ink">Síntomas</h1>
      </header>

      <div className="grid border-t border-border sm:grid-cols-2">
        {symptoms.map((symptom, i) => (
          <Link
            key={symptom.id}
            href={`/sintomas/${symptom.slug}`}
            className={`border-b border-border p-5 transition-colors hover:bg-muted/60 ${i % 2 === 0 ? "sm:border-r" : ""}`}
          >
            <h2 className="font-semibold text-ink">{symptom.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{symptom.description.slice(0, 110)}…</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
