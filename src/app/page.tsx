import Link from "next/link";
import { doctor, diseases, services, symptoms } from "@/data";
import { generateHomeSchemas } from "@/lib/schemas";
import { formatCredentials } from "@/lib/credentials";
import StructuredData from "@/components/StructuredData";
import CardImageHeader from "@/components/CardImageHeader";
import ServiceShowcase from "@/components/ServiceShowcase";
import SpineAxisMotif from "@/components/SpineAxisMotif";
import DoctorPhoto from "@/components/DoctorPhoto";
import InstitutionBadge from "@/components/InstitutionBadge";
import TestimonialsSection from "@/components/TestimonialsSection";
import { Banknote, CreditCard, ShieldCheck, Phone, MessageCircle, AlertTriangle } from "lucide-react";

const diseaseById = new Map(diseases.map((d) => [d.id, d]));
const homeDiseaseIds = ["d-hernia-disco", "d-estenosis-canal-lumbar", "d-escoliosis", "d-gonartrosis", "d-coxartrosis", "d-lesiones-deportivas"];
const homeDiseases = homeDiseaseIds.map((id) => diseaseById.get(id)!).filter(Boolean);

const homeFractureIds = [
  "d-fractura-cadera",
  "d-fractura-vertebral-osteoporosis",
  "d-fractura-muneca",
  "d-fractura-tobillo",
  "d-fractura-clavicula-hombro",
  "d-fractura-femur-tibia",
];
const homeFractures = homeFractureIds.map((id) => diseaseById.get(id)!).filter(Boolean);

const serviceById = new Map(services.map((s) => [s.id, s]));
const homeServiceIds = ["sv-cirugia-columna-minima-invasiva", "sv-vertebroplastia", "sv-artrodesis-vertebral", "sv-protesis-rodilla", "sv-protesis-cadera", "sv-artroscopia-rodilla"];
const homeServices = homeServiceIds.map((id) => serviceById.get(id)!).filter(Boolean);

const symptomById = new Map(symptoms.map((s) => [s.id, s]));
const homeSymptomIds = ["sy-dolor-lumbar", "sy-dolor-rodilla", "sy-dolor-cadera", "sy-adormecimiento-extremidades", "sy-dolor-irradiado-pierna"];
const homeSymptoms = homeSymptomIds.map((id) => symptomById.get(id)!).filter(Boolean);

const hasRealPrice = doctor.consultationPrice > 1;

export default function Home() {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, ${doctor.title} ${doctor.name}. Me gustaría agendar una consulta.`
  )}`;

  return (
    <>
      <StructuredData data={generateHomeSchemas()} />

      {/* Hero: texto a la izquierda, foto del doctor en su propia columna a
          la derecha. El motivo "Eje Vertebral" queda en una capa absoluta
          independiente que nunca cambia de tamaño/posición por la foto
          (lección 2026-12-14: motivo y foto siempre en espacios separados). */}
      <section className="relative flex min-h-[calc(100dvh-var(--header-h,104px))] flex-col overflow-hidden bg-background">
        <div aria-hidden="true" className="pointer-events-none absolute -right-6 top-0 h-full w-[180px] opacity-[0.14] md:w-[220px]">
          <SpineAxisMotif className="h-full w-full" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-4 py-16 lg:grid-cols-[1.2fr_0.9fr]">
          <div>
            <p className="font-heading text-lg font-medium text-primary">{doctor.specialistTitle}</p>
            <h1 className="font-heading mt-2 max-w-xl text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">
              {doctor.title} {doctor.name}
            </h1>
            <p className="mt-3 inline-block border-l-2 border-accent pl-3 text-base font-medium text-ink/80">
              Alta especialidad en {doctor.subspecialty}
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
              Diagnóstico preciso y cirugía mínimamente invasiva de columna, cadera y rodilla en {doctor.city}, {doctor.state}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-primary bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Agendar por WhatsApp
              </a>
              <a
                href={`tel:${doctor.phone}`}
                className="flex items-center gap-2 border border-ink/25 px-6 py-3.5 font-semibold text-ink transition-colors hover:border-ink"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Llamar al consultorio
              </a>
            </div>
          </div>

          <div className="hidden aspect-[4/5] w-full max-w-[340px] justify-self-end lg:block">
            <DoctorPhoto src={doctor.photo} alt={`${doctor.title} ${doctor.name}`} />
          </div>
        </div>
      </section>

      {/* Franja de estadísticas reales (pacientes/procedimientos) — nunca omitida
          por falta de "años de experiencia", se reconstruye con los datos reales
          que sí existen (AGENTS.md §1). */}
      {doctor.stats && doctor.stats.length > 0 && (
        <section className="border-y border-border bg-ink px-4 py-8 text-ink-foreground">
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 text-center sm:grid-cols-2">
            {doctor.stats.map((stat, i) => (
              <div key={i}>
                <p className="font-heading text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1 text-sm opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sobre el doctor */}
      {/* Sobre el doctor — "expediente" en una sola ficha con borde grueso
          superior (no el patrón foto-sticky-izquierda + grid-cols-0.8fr/1.2fr
          de bio+blockquote+tarjetas ya usado en Blanca/Emmanuel): bio a
          ancho completo arriba, cita como franja centrada con reglas, y la
          foto grande se empareja con la formación (no con la bio) en una
          fila final — misma foto reservada en tamaño generoso, pareja de
          contenido distinta, lista de renglones en vez de tarjetas en grid. */}
      <section aria-labelledby="about-heading" className="px-4 py-20">
        <div className="mx-auto max-w-5xl border-t-4 border-primary">
          <div className="border-b border-border py-8">
            <h2 id="about-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
              {doctor.title} {doctor.name}
            </h2>
            <p className="mt-1 text-primary">
              {doctor.specialistTitle} — {doctor.subspecialty}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">{formatCredentials(doctor)}</p>
            <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">{doctor.bio}</p>
          </div>

          <div className="border-b border-border py-8 text-center">
            <p className="font-heading mx-auto max-w-2xl text-lg text-ink/90">{doctor.philosophy}</p>
          </div>

          <div className="grid gap-8 py-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div className="aspect-[4/5] w-full max-w-sm">
              <DoctorPhoto src={doctor.photo} alt={`${doctor.title} ${doctor.name}`} />
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-ink">Certificaciones y formación</h3>
              <div className="mt-5 divide-y divide-border">
                {[
                  ...doctor.education.map((e) => ({
                    name: e.degree,
                    institution: e.institution,
                    acronym: e.acronym,
                    logo: e.logo,
                  })),
                  ...doctor.certifications.map((c) => ({
                    name: c.name,
                    institution: c.institution,
                    acronym: c.acronym,
                    logo: c.logo,
                  })),
                ].map((item, i) => {
                  const acronym =
                    item.acronym ??
                    item.institution
                      .split(" ")
                      .filter((w) => w.length > 2)
                      .slice(0, 3)
                      .map((w) => w[0])
                      .join("")
                      .toUpperCase();

                  return (
                    <div key={i} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-4">
                      <InstitutionBadge acronym={acronym} institution={item.institution} logo={item.logo} />
                      <p className="text-sm font-semibold text-ink">{item.name}</p>
                      <span aria-hidden="true" className="hidden h-px flex-1 border-t border-dashed border-border sm:block" />
                      <p className="shrink-0 text-xs text-muted-foreground">{item.institution}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enfermedades: franja horizontal de fichas tipo "spec sheet" (imagen
          izquierda, texto derecha), disposición distinta de la de
          Servicios (selector interactivo) y Síntomas (lista densa). */}
      <section aria-labelledby="diseases-heading" className="border-y border-border bg-muted/40 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between gap-4">
            <h2 id="diseases-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
              Enfermedades que atendemos
            </h2>
            <Link href="/enfermedades" className="shrink-0 text-sm font-medium text-primary hover:underline">
              Ver todas
            </Link>
          </div>
          <div className="mt-8 flex gap-5 overflow-x-auto pb-4 [scrollbar-width:thin] snap-x snap-mandatory">
            {homeDiseases.map((disease) => (
              <article key={disease.id} className="card-tech w-[320px] shrink-0 snap-start overflow-hidden">
                <CardImageHeader src={disease.image} alt={disease.name} aspect="16/10" sizes="320px" />
                <div className="p-5">
                  <h3 className="font-semibold text-ink">{disease.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{disease.description.slice(0, 110)}…</p>
                  <Link href={`/enfermedades/${disease.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                    Ver guía médica
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fracturas y traumatología: apartado dedicado con las 6 fracturas
          frecuentes, acceso directo a osteosíntesis/vertebroplastia y línea
          real de urgencias (nunca WhatsApp para urgencias). */}
      <section id="fracturas" aria-labelledby="fractures-heading" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wide text-primary uppercase">Traumatología y urgencias</p>
              <h2 id="fractures-heading" className="font-heading mt-1 text-2xl font-bold text-ink sm:text-3xl">
                Atención de fracturas
              </h2>
            </div>
            <Link href="/enfermedades#fracturas" className="shrink-0 text-sm font-medium text-primary hover:underline">
              Ver apartado de fracturas
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {homeFractures.map((fracture) => (
              <article key={fracture.id} className="card-tech overflow-hidden">
                <CardImageHeader
                  src={fracture.image}
                  alt={fracture.name}
                  aspect="16/10"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="p-5">
                  <h3 className="font-semibold text-ink">{fracture.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{fracture.description.slice(0, 115)}…</p>
                  <Link href={`/enfermedades/${fracture.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                    Ver guía médica
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-4 border border-border bg-muted/40 p-5 md:grid-cols-[1fr_auto] md:items-center">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-semibold text-ink">Manejo conservador y quirúrgico oportuno</p>
                <p className="mt-1 text-muted-foreground">
                  Estabilización con{" "}
                  <Link href="/servicios/osteosintesis-fracturas" className="font-medium text-primary hover:underline">
                    osteosíntesis de fracturas
                  </Link>{" "}
                  y{" "}
                  <Link href="/servicios/vertebroplastia" className="font-medium text-primary hover:underline">
                    vertebroplastia
                  </Link>{" "}
                  según el tipo de lesión. Ante una caída o traumatismo agudo, acude a valoración inmediata.
                </p>
              </div>
            </div>
            {doctor.emergencyPhone && (
              <a
                href={`tel:${doctor.emergencyPhone}`}
                className="inline-flex items-center justify-center gap-2 border border-accent bg-accent px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Urgencias: {doctor.emergencyPhone}
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Servicios: selector interactivo con ficha técnica (duración/anestesia/recuperación). */}
      <section aria-labelledby="services-heading" className="border-t border-border py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between gap-4">
            <h2 id="services-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
              Cirugías y procedimientos
            </h2>
            <Link href="/servicios" className="shrink-0 text-sm font-medium text-primary hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="mt-8">
            <ServiceShowcase services={homeServices} featuredId="sv-cirugia-columna-minima-invasiva" />
          </div>
        </div>
      </section>

      {/* Síntomas: lista densa de filas horizontales (imagen izquierda, texto
          derecha), ritmo distinto de las tarjetas en grid de Enfermedades. */}
      <section aria-labelledby="symptoms-heading" className="border-y border-border bg-muted/40 py-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-end justify-between gap-4">
            <h2 id="symptoms-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
              Síntomas que atendemos
            </h2>
            <Link href="/sintomas" className="shrink-0 text-sm font-medium text-primary hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {homeSymptoms.map((symptom) => (
              <Link
                key={symptom.id}
                href={`/sintomas/${symptom.slug}`}
                className="flex items-center gap-5 py-4 transition-colors hover:bg-background"
              >
                <div className="h-20 w-28 shrink-0 overflow-hidden">
                  <CardImageHeader src={symptom.image} alt={symptom.name} aspect="4/3" sizes="112px" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-ink">{symptom.name}</p>
                  <p className="mt-1 truncate text-sm text-muted-foreground">{symptom.description.slice(0, 90)}…</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Opiniones reales de pacientes (Google Maps) */}
      <TestimonialsSection
        testimonials={doctor.testimonials}
        googleRating={doctor.googleRating}
        sameAs={doctor.sameAs}
      />

      {/* Métodos de pago y seguros — sin precio real confirmado (AGENTS.md §4):
          nunca se inventa una cifra; la sección se reconstruye con los datos
          reales de pago/seguros, con la misma jerarquía visual que tendría el precio. */}
      <section aria-labelledby="payment-heading" className="py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 id="payment-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            {hasRealPrice ? "Precio de consulta y forma de pago" : "Forma de pago y seguros"}
          </h2>
          {hasRealPrice && <p className="mt-4 font-heading text-4xl font-bold text-primary">${doctor.consultationPrice.toLocaleString("es-MX")} MXN</p>}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {doctor.paymentMethods.map((method) => (
              <span key={method} className="card-tech flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-ink">
                {method.toLowerCase().includes("efectivo") ? <Banknote className="h-4 w-4 text-primary" /> : <CreditCard className="h-4 w-4 text-primary" />}
                {method}
              </span>
            ))}
            {doctor.insurances?.map((insurance) => (
              <span key={insurance} className="card-tech flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-ink">
                <ShieldCheck className="h-4 w-4 text-primary" />
                {insurance}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-ink px-4 py-20 text-center text-ink-foreground">
        <div aria-hidden="true" className="pointer-events-none absolute -left-10 top-1/2 h-[140%] w-[140px] -translate-y-1/2 opacity-10">
          <SpineAxisMotif className="h-full w-full" tone="primary" />
        </div>
        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 id="cta-heading" className="font-heading text-2xl font-bold sm:text-3xl">
            Agenda tu valoración de columna u ortopedia
          </h2>
          <p className="mt-3 opacity-80">
            {doctor.title} {doctor.name} atiende en {doctor.city}, {doctor.state}, con diagnóstico preciso desde la primera consulta.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 border border-primary bg-primary px-8 py-4 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Agendar por WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
