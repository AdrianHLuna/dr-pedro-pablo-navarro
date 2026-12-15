import { AlertTriangle } from "lucide-react";

interface AlarmSignsSectionProps {
  signs: string[];
}

/**
 * AISO v3.1 §3.8 — obligatoria en toda página de síntoma. Dirige a
 * urgencias, nunca a WhatsApp. Usa el rojo real del logo (`--accent`) en
 * vez de la paleta roja genérica de Tailwind — coincide exactamente con el
 * subrayado rojo del emblema real, único uso deliberado de ese acento como
 * campo de color en todo el sitio.
 */
export default function AlarmSignsSection({ signs }: AlarmSignsSectionProps) {
  return (
    <section className="my-8 border-2 border-accent bg-accent/5 p-6">
      <h2 className="flex items-center gap-2 text-lg font-bold text-accent">
        <AlertTriangle className="shrink-0" aria-hidden="true" />
        Señales de alarma: acude a urgencias
      </h2>
      <p className="mt-2 text-sm text-ink/80">
        Si presentas cualquiera de lo siguiente, acude de inmediato a un servicio de urgencias o llama a
        emergencias. No esperes a agendar una consulta ni escribas por WhatsApp.
      </p>
      <ul className="mt-4 space-y-2 text-sm text-ink">
        {signs.map((sign, i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden="true" className="text-accent">—</span>
            <span>{sign}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
