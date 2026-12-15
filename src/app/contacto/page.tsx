import type { Metadata } from "next";
import { MapPin, Clock, Phone, AlertTriangle } from "lucide-react";
import { doctor } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import MapFacade from "@/components/MapFacade";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Agenda tu cita con ${doctor.title} ${doctor.name} en ${doctor.city}. Dirección, horario y mapa.`,
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, ${doctor.title} ${doctor.name}. Me gustaría agendar una cita.`
  )}`;

  return (
    <main className="pb-20">
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]} isDark={false} />

      <header className="mx-auto max-w-5xl px-4 pb-8">
        <h1 className="font-heading text-3xl font-bold text-ink">Contacto</h1>
      </header>

      <MapFacade address={doctor.address} whatsapp={doctor.whatsapp} />

      <div className="mx-auto mt-10 grid max-w-5xl gap-5 px-4 sm:grid-cols-2">
        <div className="card-tech p-5">
          <h2 className="flex items-center gap-2 font-semibold text-ink">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            Dirección
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {doctor.address}
            <br />
            {doctor.city}, {doctor.state}
          </p>
        </div>
        <div className="card-tech p-5">
          <h2 className="flex items-center gap-2 font-semibold text-ink">
            <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
            Horario
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">{doctor.schedule}</p>
        </div>
        <div className="card-tech p-5">
          <h2 className="flex items-center gap-2 font-semibold text-ink">
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            Agendar cita
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">Tel: {doctor.phone}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
              WhatsApp
            </a>
            <a href={`tel:${doctor.phone}`} className="border border-ink/25 px-4 py-2 text-sm font-semibold text-ink">
              Llamar
            </a>
          </div>
        </div>
        {doctor.emergencyPhone && (
          <div className="border-2 border-accent bg-accent/5 p-5">
            <h2 className="flex items-center gap-2 font-semibold text-accent">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              Urgencias
            </h2>
            <p className="mt-2 text-sm text-ink/80">Línea directa para urgencias, nunca por WhatsApp.</p>
            <a href={`tel:${doctor.emergencyPhone}`} className="mt-3 inline-block border border-accent bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
              Llamar a urgencias
            </a>
          </div>
        )}
      </div>
    </main>
  );
}
