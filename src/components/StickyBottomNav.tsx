"use client";

import { doctor } from "@/data";
import { trackEvent } from "@/lib/analytics";

/**
 * Barra inferior móvil — ras de borde con una regla superior roja (acento
 * real del logo) en vez de la píldora flotante ya usada por otro sitio del
 * registro. Split 60/40, divisor vertical tipo plano técnico.
 */
export default function StickyBottomNav() {
  const cleanWhatsapp = doctor.whatsapp.replace(/\D/g, "");
  const message = encodeURIComponent(
    `Hola, ${doctor.title} ${doctor.name}. Vi su página web y me gustaría agendar una cita.`
  );

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 flex border-t-2 border-accent md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={`tel:${doctor.phone}`}
        onClick={() => trackEvent("clic_agendar_cita", { source: "sticky_nav" })}
        className="relative flex min-h-[44px] w-[60%] items-center justify-center gap-2 bg-ink py-3 text-sm font-semibold text-ink-foreground"
      >
        <span className="absolute inset-0 -z-10 bg-ink/50 motion-safe:animate-ping" aria-hidden="true" />
        Agendar Cita
      </a>
      <a
        href={`https://wa.me/${cleanWhatsapp}?text=${message}`}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent("clic_whatsapp", { source: "sticky_nav" })}
        className="flex min-h-[44px] w-[40%] items-center justify-center border-l border-ink/20 bg-primary py-3 text-sm font-semibold text-primary-foreground"
      >
        WhatsApp
      </a>
    </div>
  );
}
