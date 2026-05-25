"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, Check } from "lucide-react";

// Drapeaux depuis public/flags/ — SVG locaux, pas d'emojis
const LANGUAGES = [
  {
    code: "fr",
    label: "Français",
    short: "FR",
    flag: "/flags/french.svg",
  },
  {
    code: "en",
    label: "English",
    short: "EN",
    flag: "/flags/united-kingdom.svg",
  },
] as const;

type LangCode = "fr" | "en";

export default function LanguageSwitcher() {
  const [current, setCurrent] = useState<LangCode>(() => {
    // Lazy initializer — lit localStorage une seule fois au montage, sans useEffect
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("vineyard-lang");
      if (saved === "en") return "en";
    }
    return "fr";
  });
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Lire la préférence sauvegardée au montage

  // Fermer en cliquant ailleurs
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const currentLang = LANGUAGES.find((l) => l.code === current)!;

  return (
    <div ref={ref} className="relative">
      {/* Bouton déclencheur */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#cdc3d2] hover:bg-[#f9f1fa] transition-colors text-sm font-label font-semibold text-[#431076]"
        aria-label="Changer de langue"
      >
        <Image
          src={currentLang.flag}
          alt={currentLang.label}
          width={20}
          height={14}
          className="rounded-sm"
        />
        <span className="hidden sm:inline">{currentLang.short}</span>
        <ChevronDown
          size={14}
          className={`text-[#7c7482] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-xl border border-[#e8e0e9] overflow-hidden z-50">
          {LANGUAGES.map(({ code, label, flag }) => (
            <button
              key={code}
              onClick={() => {
                setCurrent(code);
                setOpen(false);
                localStorage.setItem("vineyard-lang", code);
                // TODO Phase 3 : router.push avec next-intl pour /fr/ ou /en/
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-label font-medium transition-colors hover:bg-[#f9f1fa] ${
                current === code
                  ? "bg-[#f4ebf5] text-[#431076] font-bold"
                  : "text-[#1e1a21]"
              }`}
            >
              <Image
                src={flag}
                alt={label}
                width={20}
                height={14}
                className="rounded-sm"
              />
              <span>{label}</span>
              {current === code && (
                <Check size={14} className="ml-auto text-[#431076]" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
