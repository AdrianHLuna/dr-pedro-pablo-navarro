import type { Metadata, Route } from "next";
import { notFound } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { diseases, symptoms } from "@/data";
import { generateSymptomSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import AlarmSignsSection from "@/components/AlarmSignsSection";
import FloatingButtons from "@/components/FloatingButtons";
import CardImageHeader from "@/components/CardImageHeader";
import DetailSidebar from "@/components/DetailSidebar";
import IconCardList from "@/components/IconCardList";
import FaqAccordion from "@/components/FaqAccordion";
import EntityThumb from "@/components/EntityThumb";

export const dynamicParams = false;

export function generateStaticParams() {
  return symptoms.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/sintomas/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
  if (!symptom) return {};

  return {
    title: symptom.seo.title,
    description: symptom.seo.description,
    keywords: symptom.seo.keywords,
    alternates: { canonical: `/sintomas/${symptom.slug}` },
    openGraph: {
      title: symptom.seo.title,
      description: symptom.seo.description,
      url: `/sintomas/${symptom.slug}`,
      type: "article",
      locale: "es_MX",
    },
  };
}

export default async function SymptomPage(props: PageProps<"/sintomas/[slug]">) {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
  if (!symptom) notFound();

  const relatedConditions = diseases.filter((d) => symptom.relatedConditions.includes(d.id));

  return (
    <>
      <StructuredData data={generateSymptomSchemas(symptom)} />
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Síntomas", href: "/sintomas" },
          { label: symptom.name },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 pb-20">
        <div className="mb-8 w-full">
          <CardImageHeader
            src={symptom.image}
            alt={symptom.name}
            aspect="21/9"
            sizes="(max-width: 1152px) 100vw, 1120px"
            preload
          />
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <DetailSidebar entityContext={symptom.name.toLowerCase()} showEmergency />

          <article>
            <h1 className="font-heading text-3xl font-bold text-ink sm:text-4xl">{symptom.name}</h1>
            {symptom.colloquialNames && symptom.colloquialNames.length > 0 && (
              <p className="mt-2 text-sm text-muted-foreground">También se describe como: {symptom.colloquialNames.join(", ")}</p>
            )}

            <section className="mt-6">
              <h2 className="font-heading text-xl font-semibold text-ink">¿Qué es {symptom.name.toLowerCase()}?</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{symptom.description}</p>
            </section>

            <AlarmSignsSection signs={symptom.alarmSigns} />

            <section className="mt-8">
              <h2 className="font-heading text-xl font-semibold text-ink">Causas posibles</h2>
              <div className="mt-3">
                <IconCardList items={symptom.causes} icon={AlertCircle} />
              </div>
            </section>

            <section className="card-tech mt-8 p-5">
              <h2 className="font-heading text-xl font-semibold text-ink">¿Por qué consultar?</h2>
              <p className="mt-2 text-muted-foreground">{symptom.whyConsult}</p>
            </section>

            {symptom.faqs && symptom.faqs.length > 0 && (
              <section className="mt-10">
                <h2 className="font-heading text-xl font-semibold text-ink">Preguntas frecuentes</h2>
                <div className="mt-3">
                  <FaqAccordion faqs={symptom.faqs} />
                </div>
              </section>
            )}

            {relatedConditions.length > 0 && (
              <section className="mt-10">
                <h2 className="font-heading text-xl font-semibold text-ink">Relacionados</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {relatedConditions.map((d) => (
                    <EntityThumb key={d.id} href={`/enfermedades/${d.slug}` as Route} name={d.name} image={d.image} />
                  ))}
                </div>
              </section>
            )}
          </article>
        </div>
      </div>

      <FloatingButtons context={symptom.name.toLowerCase()} />
    </>
  );
}
