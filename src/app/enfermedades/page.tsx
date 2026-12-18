import Link from "next/link";
import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { diseases, doctor } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardImageHeader from "@/components/CardImageHeader";

export const metadata: Metadata = {
  title: "Enfermedades y Fracturas que Atendemos",
  description: "Catálogo de enfermedades de columna, articulaciones y fracturas atendidas en consulta de ortopedia y traumatología.",
  alternates: { canonical: "/enfermedades" },
};

const diseaseById = new Map(diseases.map((d) => [d.id, d]));
const groups = [
  {
    id: "columna",
    title: "Columna",
    ids: ["d-hernia-disco", "d-lumbalgia", "d-estenosis-canal-lumbar", "d-escoliosis", "d-espondilolistesis", "d-ciatica"],
  },
  {
    id: "fracturas",
    title: "Fracturas y traumatología",
    ids: [
      "d-fractura-cadera",
      "d-fractura-vertebral-osteoporosis",
      "d-fractura-muneca",
      "d-fractura-tobillo",
      "d-fractura-clavicula-hombro",
      "d-fractura-femur-tibia",
    ],
  },
  { id: "cadera-rodilla", title: "Cadera y rodilla", ids: ["d-gonartrosis", "d-coxartrosis", "d-lesiones-deportivas"] },
  { id: "mano-hombro", title: "Mano y hombro", ids: ["d-tunel-carpiano", "d-tendinitis-hombro"] },
].map((g) => ({ id: g.id, title: g.title, items: g.ids.map((id) => diseaseById.get(id)!).filter(Boolean) }));

/**
 * Índice completo en lista por región anatómica y traumatología (no grid de
 * tarjetas, no grid-cols-3 ya usado en Blanca/Emmanuel) — filas anchas con
 * miniatura izquierda, agrupadas con encabezados reales, catálogo completo
 * visible sin requerir interacción (AGENTS.md §2).
 */
export default function EnfermedadesPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-20">
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Enfermedades" }]} />
      <header className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-ink">Enfermedades y fracturas que atendemos</h1>
      </header>

      {groups.map((group) => (
        <section key={group.id} id={group.id} className="mb-10 scroll-mt-32">
          <h2 className="font-heading border-b-2 border-primary pb-2 text-lg font-semibold text-ink">{group.title}</h2>
          {group.id === "fracturas" && doctor.emergencyPhone && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-l-4 border-accent bg-muted/60 px-4 py-3 text-sm">
              <p className="text-ink/90">
                ¿Traumatismo reciente o sospecha de fractura? La valoración temprana reduce complicaciones.
              </p>
              <a
                href={`tel:${doctor.emergencyPhone}`}
                className="inline-flex shrink-0 items-center gap-2 border border-accent bg-accent px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Urgencias: {doctor.emergencyPhone}
              </a>
            </div>
          )}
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
