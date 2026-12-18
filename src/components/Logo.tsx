import Image from "next/image";
import { doctor } from "@/data";

interface LogoProps {
  iconSize?: number;
  variant?: "default" | "inverted";
}

/**
 * Logo real: isotipo recortado (columna vertebral en círculo, sin el
 * wordmark incrustado en la imagen) + nombre como texto HTML real — nunca
 * agrandar la imagen completa del logo para que el texto se lea (AGENTS.md
 * §6, lección de `dra-martha-llamas`). `variant="inverted"` para el footer
 * oscuro: el isotipo real ya tiene su propio círculo navy, así que se monta
 * sobre un disco claro para mantenerse legible sobre fondo oscuro.
 */
export default function Logo({ iconSize = 44, variant = "default" }: LogoProps) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <span
        className={`flex shrink-0 items-center justify-center rounded-full ${variant === "inverted" ? "bg-background p-1" : ""}`}
        style={{ width: iconSize, height: iconSize }}
      >
        <Image src="/brand/logo-icon.png" alt="" width={iconSize} height={iconSize} className="h-full w-full object-contain" preload />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className={`truncate font-heading text-base font-semibold sm:text-lg ${variant === "inverted" ? "text-ink-foreground" : "text-ink"}`}>
          {doctor.title} {doctor.name}
        </span>
        <span className="truncate text-xs font-medium text-primary">
          {doctor.subspecialty}
        </span>
        <span className={`truncate text-[11px] font-medium ${variant === "inverted" ? "text-ink-foreground/80" : "text-muted-foreground"}`}>
          Traumatología y Ortopedia
        </span>
      </span>
    </span>
  );
}
