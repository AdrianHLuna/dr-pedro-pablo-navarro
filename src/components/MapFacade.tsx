interface MapFacadeProps {
  address: string;
  whatsapp: string;
}

/**
 * Mapa de Google real e interactivo desde la primera carga (AGENTS.md §7) —
 * sin `loading="lazy"`, sin tarjeta superpuesta. Tratamiento distinto a los
 * demás sitios del registro: panel contenido (no a sangre completa) con
 * marco técnico de esquinas, proporción 55vh/45vh — eje de diversidad
 * obligatorio (AGENTS.md §1).
 */
export default function MapFacade({ address }: MapFacadeProps) {
  const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <div className="mx-auto max-w-5xl px-4">
      <div className="relative h-[45vh] w-full border border-border bg-muted md:h-[55vh]">
        <iframe
          src={mapsEmbedUrl}
          className="h-full w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicación del consultorio"
        />
        <span aria-hidden="true" className="pointer-events-none absolute -left-1.5 -top-1.5 h-5 w-5 border-l-2 border-t-2 border-primary" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-5 w-5 border-b-2 border-r-2 border-primary" />
      </div>
    </div>
  );
}
