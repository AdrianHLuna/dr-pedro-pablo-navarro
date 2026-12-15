"use client";

import { Phone } from "lucide-react";
import { doctor } from "@/data";
import { trackEvent } from "@/lib/analytics";

/** Glifo real de WhatsApp — nunca un ícono de chat genérico (regla project-wide). */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.04 0C5.46 0 .12 5.34.12 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.86 11.86 0 0 0 5.78 1.47h.005c6.58 0 11.92-5.34 11.92-11.92C23.965 5.34 18.62 0 12.04 0zm0 21.75h-.005a9.82 9.82 0 0 1-5.005-1.37l-.36-.213-3.71.97.99-3.615-.235-.372a9.8 9.8 0 0 1-1.5-5.238c0-5.44 4.43-9.87 9.875-9.87 2.638 0 5.117 1.03 6.982 2.896a9.81 9.81 0 0 1 2.888 6.982c0 5.44-4.43 9.83-9.87 9.83z" />
    </svg>
  );
}

interface FloatingButtonsProps {
  /** Contexto de la página para el mensaje de WhatsApp. Ej: "hernia de disco" */
  context?: string;
}

/**
 * Panel de control acoplado al borde derecho, a media altura (no esquina
 * inferior en círculos apilados, el patrón por defecto de la plantilla que
 * AGENTS.md §1 marca como repetido sin variar entre sitios). Botones
 * rectangulares con marca de tick a la izquierda, consistentes con el
 * lenguaje de plano técnico de este sitio.
 */
const FloatingButtons = ({ context }: FloatingButtonsProps) => {
  const cleanWhatsapp = doctor.whatsapp.replace(/\D/g, "");

  const message = context
    ? `Hola, ${doctor.title} ${doctor.name}. Vi su página sobre ${context} y me gustaría agendar una valoración.`
    : `Hola, ${doctor.title} ${doctor.name}. Vi su página web y me gustaría agendar una cita.`;

  const whatsappLink = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(message)}`;
  const phoneLink = `tel:${doctor.phone}`;

  return (
    <div className="fixed right-0 top-1/2 z-50 hidden -translate-y-1/2 flex-col md:flex">
      <a
        target="_blank"
        href={whatsappLink}
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
        className="group relative flex items-center gap-2 border-y border-l border-border bg-surface py-3 pl-3 pr-4 shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
        onClick={() => trackEvent("clic_whatsapp", { source: "floating" })}
      >
        <span className="absolute left-0 top-0 h-full w-[3px] bg-primary" aria-hidden="true" />
        <WhatsAppIcon className="h-5 w-5 text-primary group-hover:text-primary-foreground" />
        <span className="hidden text-sm font-medium lg:inline">WhatsApp</span>
      </a>
      <a
        href={phoneLink}
        aria-label="Llamar al consultorio"
        className="group relative flex items-center gap-2 border-b border-l border-border bg-surface py-3 pl-3 pr-4 shadow-sm transition-colors hover:bg-ink hover:text-ink-foreground"
        onClick={() => trackEvent("clic_llamar", { source: "floating" })}
      >
        <span className="absolute left-0 top-0 h-full w-[3px] bg-ink" aria-hidden="true" />
        <Phone size={18} className="text-ink group-hover:text-ink-foreground" />
        <span className="hidden text-sm font-medium lg:inline">Llamar</span>
      </a>
    </div>
  );
};

export default FloatingButtons;
