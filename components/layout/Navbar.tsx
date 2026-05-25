"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, User } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/evenements", label: "Événements" },
  { href: "/sermons", label: "Sermons" },
  { href: "/ministeres", label: "Ministères" },
  { href: "/actualites", label: "Blog" },
  { href: "/eglises", label: "Trouver une Église" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="flex justify-between items-center px-6 py-3 max-w-7xl mx-auto">

        {/* Logo */}
        <Link href="/" className="text-xl font-extrabold text-[#431076] italic font-headline tracking-tight shrink-0">
          Vineyard Cameroun
        </Link>

        {/* Nav links — desktop */}
        <div className="hidden lg:flex items-center gap-5 font-headline font-bold text-sm tracking-tight">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={
                  isActive
                    ? "text-[#755b00] border-b-2 border-[#755b00] pb-0.5"
                    : "text-slate-600 hover:text-[#431076] transition-colors"
                }
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Sélecteur de langue */}
          <LanguageSwitcher />

          {/* Faire un don */}
          <Link
            href="/dons"
            className="hidden sm:flex items-center gap-1.5 bg-[#431076] text-white px-4 py-2 rounded-lg font-label font-bold text-sm hover:bg-[#5b2d8e] transition-colors"
          >
            <Heart size={14} />
            Faire un don
          </Link>

          {/* Connexion */}
          <Link
            href="/connexion"
            aria-label="Se connecter"
            title="Se connecter"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-[#cdc3d2] text-[#431076] hover:bg-[#f9f1fa] transition-colors"
          >
            <User size={16} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
