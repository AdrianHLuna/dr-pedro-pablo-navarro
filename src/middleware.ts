import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// AGENTS.md §4 (2026-10-19): todo sitio nuevo nace en un dominio *.vercel.app
// antes de que el cliente asigne su dominio final — sin esto queda indexable
// ahí mientras tanto. Se basa en el host real de la petición, no en una
// variable de entorno, así que deja de aplicar solo en cuanto Vercel sirva el
// dominio final, sin tocar código.
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  if (request.nextUrl.hostname.endsWith(".vercel.app")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}
