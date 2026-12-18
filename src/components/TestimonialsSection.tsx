import { ExternalLink, Star } from "lucide-react";
import type { Testimonial } from "@/types/schema";

interface TestimonialsSectionProps {
  testimonials?: Testimonial[];
  googleRating?: { value: number; count: number };
  sameAs?: string[];
}

function getPlatformLabel(url: string): string {
  const lower = url.toLowerCase();
  if (lower.includes("doctoralia")) return "Doctoralia";
  if (lower.includes("google") || lower.includes("g.page")) return "Google";
  return "Opinión verificada";
}

function formatDateEs(dateStr: string): string {
  if (/^\d{4}-\d{2}$/.test(dateStr)) {
    const [y, m] = dateStr.split("-").map(Number);
    const date = new Date(Date.UTC(y, m - 1, 1));
    return new Intl.DateTimeFormat("es-MX", {
      year: "numeric",
      month: "long",
      timeZone: "UTC",
    }).format(date);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat("es-MX", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/**
 * Sección de opiniones reales de pacientes (Doctoralia / Google).
 * Solo se renderiza cuando existen reseñas reales verificables o perfiles
 * externos confirmados en `doctor.ts` — nunca muestra testimonios ficticios.
 */
export default function TestimonialsSection({ testimonials, googleRating, sameAs }: TestimonialsSectionProps) {
  const hasTestimonials = Boolean(testimonials && testimonials.length > 0);
  const platformLinks = (sameAs ?? []).filter((url) => {
    const lower = url.toLowerCase();
    return lower.includes("doctoralia") || lower.includes("google") || lower.includes("g.page");
  });

  if (!hasTestimonials && platformLinks.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="testimonials-heading" className="border-y border-border bg-muted/40 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wide text-primary uppercase">Opiniones verificadas</p>
            <h2 id="testimonials-heading" className="font-heading mt-1 text-2xl font-bold text-ink sm:text-3xl">
              Lo que opinan los pacientes
            </h2>
            {googleRating && (
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span className="font-heading text-base font-bold text-ink">{googleRating.value.toFixed(1)}</span>
                <span className="flex items-center gap-0.5" aria-label={`${googleRating.value.toFixed(1)} de 5 estrellas`}>
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
                  ))}
                </span>
                <span>· {googleRating.count} opiniones en Google</span>
              </div>
            )}
          </div>

          {hasTestimonials && platformLinks.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {platformLinks.map((url) => {
                const label = getPlatformLabel(url);
                return (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-ink/25 bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                  >
                    Ver opiniones en {label}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        {hasTestimonials ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials!.map((item) => {
              const platform = getPlatformLabel(item.sourceUrl);
              return (
                <article key={item.id} className="card-tech flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5" aria-label={`${item.rating} de 5 estrellas`}>
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className={`h-4 w-4 ${idx < item.rating ? "fill-primary text-primary" : "text-border"}`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="border border-border bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                        {platform}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-ink/90">&ldquo;{item.text}&rdquo;</p>
                  </div>

                  <footer className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 text-xs">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-ink">{item.patientName}</p>
                      <p className="text-muted-foreground">{formatDateEs(item.date)}</p>
                    </div>
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-medium text-primary hover:underline"
                    >
                      Ver fuente
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </footer>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="card-tech mt-8 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold text-ink">Consulta las experiencias reales de pacientes atendidos</p>
              <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                Lee las valoraciones y comentarios verificados directamente en el perfil oficial de Google Maps.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {platformLinks.map((url) => {
                const label = getPlatformLabel(url);
                return (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 border border-primary bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Leer opiniones en {label}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
