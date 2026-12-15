"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Stethoscope } from "lucide-react";
import type { Route } from "next";

interface EntityThumbProps {
  href: Route;
  name: string;
  image?: string;
}

/** Tarjeta de "Relacionados" con miniatura real (con fallback) — nunca un enlace de solo texto. */
export default function EntityThumb({ href, name, image }: EntityThumbProps) {
  const [failed, setFailed] = useState(!image);

  return (
    <Link href={href} className="card-tech flex items-center gap-3 p-3 transition-colors hover:border-primary">
      <div className="relative h-14 w-20 shrink-0 overflow-hidden bg-muted">
        {failed ? (
          <div className="flex h-full w-full items-center justify-center">
            <Stethoscope className="h-5 w-5 text-ink/25" aria-hidden="true" />
          </div>
        ) : (
          <Image src={image as string} alt="" fill className="object-cover" sizes="80px" onError={() => setFailed(true)} />
        )}
      </div>
      <p className="text-sm font-medium text-ink">{name}</p>
    </Link>
  );
}
