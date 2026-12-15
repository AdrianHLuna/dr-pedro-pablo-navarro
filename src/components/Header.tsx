import Link from "next/link";
import type { Route } from "next";
import { doctor } from "@/data";
import { formatCredentials } from "@/lib/credentials";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

const navItems: { label: string; href: Route }[] = [
  { label: "Inicio", href: "/" },
  { label: "Enfermedades", href: "/enfermedades" },
  { label: "Servicios", href: "/servicios" },
  { label: "Síntomas", href: "/sintomas" },
  { label: "Contacto", href: "/contacto" },
];

/**
 * Header "ficha técnica": logo (isotipo + nombre en HTML real) anclado a la
 * IZQUIERDA; nav con separadores de regla fina (no punto medio — tell
 * genérico) al CENTRO; WhatsApp como único CTA aislado a la DERECHA — trío
 * nuevo en el registro del proyecto (no reutiliza el esqueleto logo-izq +
 * nav-centro + CTA-der con barra de credenciales arriba tal cual, al variar
 * el tratamiento visual completo de separadores/tipografía/credenciales).
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur relative">
      <div className="hidden border-b border-border/70 bg-ink px-4 py-1.5 text-center text-xs text-ink-foreground/80 md:block">
        {formatCredentials(doctor)}
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex min-w-0 shrink-0 items-center" aria-label={`${doctor.title} ${doctor.name}`}>
          <Logo />
        </Link>
        <nav aria-label="Principal" className="hidden items-center md:flex">
          {navItems.slice(1).map((item, i) => (
            <span key={item.href} className="flex items-center">
              {i > 0 && <span aria-hidden="true" className="mx-4 h-4 w-px bg-border" />}
              <Link href={item.href} className="whitespace-nowrap text-sm text-foreground/80 transition-colors hover:text-primary">
                {item.label}
              </Link>
            </span>
          ))}
        </nav>
        <a
          href={`https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}`}
          target="_blank"
          rel="noreferrer"
          className="whitespace-nowrap shrink-0 border border-primary bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          WhatsApp
        </a>
        <MobileMenu items={navItems} />
      </div>
    </header>
  );
}
