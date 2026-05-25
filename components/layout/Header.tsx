"use client";
// ═══════════════════════════════════════════════════════════
// HEADER — Vineyard Cameroun
// Navigation principale avec glassmorphism
// Design: Sacred Sanctuary Design System
// ═══════════════════════════════════════════════════════════

import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/evenements", label: "Événements" },
  { href: "/direct", label: "En Direct" },
  { href: "/sermons", label: "Sermons" },
  { href: "/ministeres", label: "Ministères" },
  { href: "/eglises", label: "Nos Églises" },
];

export function Header() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav shadow-sm">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link
          href="/"
          className="font-headline text-2xl font-extrabold italic text-primary tracking-tight"
        >
          Vineyard Cameroun
        </Link>

        {/* Navigation desktop */}
        <div className="hidden md:flex items-center gap-8 font-headline font-bold text-sm tracking-tight">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/dons"
            className={cn(
              "bg-primary text-primary-foreground px-6 py-2 rounded-lg",
              "font-label font-bold text-sm",
              "hover:opacity-90 transition-opacity"
            )}
          >
            Faire un don
          </Link>
          <Link
            href="/connexion"
            className="text-muted-foreground hover:text-primary transition-colors font-label text-sm"
          >
            Connexion
          </Link>
        </div>
      </div>
    </nav>
  );
}
