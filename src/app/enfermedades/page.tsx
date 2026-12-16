import Link from "next/link";
import type { Metadata } from "next";
import { diseases } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardImageHeader from "@/components/CardImageHeader";

export const metadata: Metadata = {
  title: "Enfermedades que Atendemos",
  description: "Catálogo de enfermedades de ortopedia, traumatología y columna atendidas en consulta, con información clara para el paciente.",
  alternates: { canonical: "/enfermedades" },
};

const diseaseById = new Map(diseases.map((d) => [d.id, d]));
const groups = [
  { title: "Columna", ids: ["d-hernia-disco", "d-lumbalgia", "d-fractura-vertebral-osteoporosis", "d-estenosis-canal-lumbar", "d-escoliosis", "d-espondilolistesis", "d-ciatica"] },
  { title: "Cadera y rodilla", ids: ["d-fractura-cadera", "d-gonartrosis", "d-coxartrosis", "d-lesiones-deportivas"] },
  { title: "Mano y hombro", ids: ["d-tunel-carpiano", "d-tendinitis-hombro"] },
].map((g) => ({ title: g.title, items: g.ids.map((id) => diseaseById.get(id)!).filter(Boolean) }));

/**
 * Índice completo en lista por región anatómica (no grid de tarjetas, no
 * grid.cols-3 ya usado en Blanca/Emmanuel) — filas anchas con miniatura
 * izquierda, agrupadas con encabezados reales, catálogo completo visible
 * sin requerir interacción (AGENTS.md §2).
 */
export default function EnfermedadesPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-20">
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Enfermedades" }]} />
      <header className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-ink">Enfermedades que atendemos</h1>
      </header>

      {groups.map((group) => (
        <section key={group.title} className="mb-10">
          <h2 className="font-heading border-b-2 border-primary pb-2 text-lg font-semibold text-ink">{group.title}</h2>
          <div className="divide-y divide-border">
            {group.items.map((disease) => (
              <Link
                key={disease.id}
                href={`/enfermedades/${disease.slug}`}
                className="flex items-center gap-5 py-5 transition-colors hover:bg-muted/60"
              >
                <div className="h-20 w-32 shrink-0 overflow-hidden">
                  <CardImageHeader src={disease.image} alt={disease.name} aspect="16/10" sizes="128px" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-ink">{disease.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{disease.description.slice(0, 130)}…</p>
                </div>
                <span className="hidden shrink-0 text-sm font-semibold text-primary sm:inline">Ver guía médica</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
