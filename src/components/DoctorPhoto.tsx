"use client";

import Image from "next/image";
import { useState } from "react";
import { UserRound } from "lucide-react";

interface DoctorPhotoProps {
  src?: string;
  alt: string;
  className?: string;
}

/**
 * Espacio para la foto grande del doctor — SIEMPRE reservado en el Hero y
 * en "Sobre mí", exista o no una foto real todavía (feedback del usuario,
 * 2026-12-08). Marco rectilíneo de borde duro con marcas de esquina tipo
 * plano técnico (consistente con la identidad de este sitio), nunca un
 * recorte orgánico. Fallback honesto mientras no haya foto real.
 */
export default function DoctorPhoto({ src, alt, className = "" }: DoctorPhotoProps) {
  const [failed, setFailed] = useState(!src);

  return (
    <div className={`relative h-full w-full ${className}`}>
      {failed ? (
        <div
          className="flex h-full w-full items-center justify-center border border-border bg-muted"
          role="img"
          aria-label={alt}
        >
          <UserRound className="h-16 w-16 text-ink/25" aria-hidden="true" />
        </div>
      ) : (
        <div className="h-full w-full overflow-hidden border border-border bg-surface">
          <Image src={src as string} alt={alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" onError={() => setFailed(true)} />
        </div>
      )}
      {/* Marcas de esquina tipo plano técnico */}
      <span aria-hidden="true" className="pointer-events-none absolute -left-1 -top-1 h-4 w-4 border-l-2 border-t-2 border-primary" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-primary" />
    </div>
  );
}
