import { MapPin, Clock, Phone, AlertTriangle } from "lucide-react";
import { doctor } from "@/data";
import DoctorPhoto from "./DoctorPhoto";

interface DetailSidebarProps {
  /** Nombre de la entidad en minúsculas, para el mensaje de WhatsApp contextual. */
  entityContext: string;
  /** Solo en vistas de síntoma: muestra la tarjeta de urgencias con `emergencyPhone`. */
  showEmergency?: boolean;
}

/**
 * Sidebar sticky de 3 fichas (perfil + CTA / ubicación-horario / urgencias
 * opcional) — patrón de referencia AGENTS.md §1, adaptado al lenguaje de
 * ficha técnica de este sitio (bordes duros, sin sombra), distinto del
 * medallón/ícono de marca usado en otros sitios del registro.
 */
export default function DetailSidebar({ entityContext, showEmergency }: DetailSidebarProps) {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, ${doctor.title} ${doctor.name}. Vi su página sobre ${entityContext} y me gustaría agendar una valoración.`
  )}`;

  return (
    <aside className="space-y-5 lg:sticky lg:top-28">
      <div className="card-tech p-5">
        <div className="flex items-center gap-3">
          <div className="h-16 w-16 shrink-0">
            <DoctorPhoto src={doctor.photo} alt={`${doctor.title} ${doctor.name}`} />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">
              {doctor.title} {doctor.name}
            </p>
            <p className="truncate text-xs text-muted-foreground">{doctor.specialistTitle}</p>
          </div>
        </div>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="mt-4 flex items-center justify-center border border-primary bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Agendar por WhatsApp
        </a>
        <a
          href={`tel:${doctor.phone}`}
          className="mt-2 flex items-center justify-center border border-ink/25 px-4 py-3 text-sm font-semibold text-ink"
        >
          Llamar al consultorio
        </a>
      </div>

      <div className="card-tech p-5 text-sm">
        <p className="flex items-start gap-2 text-ink">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            {doctor.address}
            <br />
            {doctor.city}, {doctor.state}
          </span>
        </p>
        <p className="mt-3 flex items-start gap-2 text-ink">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          {doctor.schedule}
        </p>
        <a
          href={doctor.googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
        >
          Cómo llegar
        </a>
      </div>

      {showEmergency && doctor.emergencyPhone && (
        <div className="border-2 border-accent bg-accent/5 p-5 text-sm">
          <p className="flex items-center gap-2 font-semibold text-accent">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            ¿Es una urgencia?
          </p>
          <p className="mt-2 text-ink/80">Si presentas señales de alarma, llama directamente a la línea de urgencias, nunca por WhatsApp.</p>
          <a
            href={`tel:${doctor.emergencyPhone}`}
            className="mt-3 flex items-center justify-center gap-2 border border-accent bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Llamar a urgencias
          </a>
        </div>
      )}
    </aside>
  );
}
