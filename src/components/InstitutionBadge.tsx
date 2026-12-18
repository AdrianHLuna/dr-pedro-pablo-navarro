"use client";

import Image from "next/image";
import { useState } from "react";

interface InstitutionBadgeProps {
  acronym: string;
  institution: string;
  logo?: string;
}

/**
 * Insignia institucional para "Certificaciones y formación": muestra el logo
 * oficial cuando existe el archivo y siempre mantiene las siglas reales
 * (UNACH, BUAP, ULSA, CMOT, AMCICO, COTECH) con ancho consistente para
 * alinear visualmente la lista.
 */
export default function InstitutionBadge({ acronym, institution, logo }: InstitutionBadgeProps) {
  const [failed, setFailed] = useState(!logo);

  if (failed || !logo) {
    return (
      <span className="inline-flex min-w-[4.5rem] shrink-0 items-center justify-center border border-primary/25 bg-primary/5 px-2 py-1 text-xs font-bold tracking-wide text-primary">
        {acronym}
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center gap-3">
      <span className="relative h-11 w-16 shrink-0 overflow-hidden border border-border bg-white">
        <Image
          src={logo}
          alt={`Logo ${institution}`}
          fill
          className="object-contain p-1"
          sizes="64px"
          onError={() => setFailed(true)}
        />
      </span>
      <span className="min-w-[3.75rem] text-xs font-bold tracking-wide text-primary">{acronym}</span>
    </span>
  );
}
