// ═══════════════════════════════════════════════════════════
// MIDDLEWARE — Vineyard Cameroun
// Gestion de l'internationalisation et protection des routes
// ═══════════════════════════════════════════════════════════

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Routes protégées (authentification requise)
const PROTECTED_ROUTES = ["/mon-espace"];

// Routes admin (rôle admin requis)
const ADMIN_ROUTES = ["/admin"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Vérifier si la route est protégée
  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  const isAdminRoute = ADMIN_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  // TODO: Vérifier le token JWT depuis les cookies
  // Pour l'instant, laisser passer (sera implémenté avec NextAuth)
  if (isProtectedRoute || isAdminRoute) {
    // const token = request.cookies.get("next-auth.session-token");
    // if (!token) {
    //   return NextResponse.redirect(new URL("/connexion", request.url));
    // }
  }

  return NextResponse.next();
}

export const config = {
  // Appliquer le middleware sur toutes les routes sauf les assets statiques
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
  ],
};
