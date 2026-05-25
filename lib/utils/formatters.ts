// ═══════════════════════════════════════════════════════════
// FORMATTERS — Vineyard Cameroun
// Fonctions de formatage pour dates, montants, etc.
// Contexte camerounais: XAF, UTC+1, FR/EN
// ═══════════════════════════════════════════════════════════

import { format, formatDistanceToNow, parseISO } from "date-fns";
import { fr } from "date-fns/locale";

// Fuseau horaire Cameroun
const CAMEROON_TIMEZONE = "Africa/Douala";

/**
 * Formate une date en français
 * @example formatDate("2024-10-12") → "12 octobre 2024"
 */
export function formatDate(date: string | Date, pattern = "d MMMM yyyy"): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, pattern, { locale: fr });
}

/**
 * Formate une date courte
 * @example formatDateShort("2024-10-12") → "12 oct. 2024"
 */
export function formatDateShort(date: string | Date): string {
  return formatDate(date, "d MMM yyyy");
}

/**
 * Formate une date avec heure
 * @example formatDateTime("2024-10-12T09:00:00") → "12 octobre 2024 à 09h00"
 */
export function formatDateTime(date: string | Date): string {
  return formatDate(date, "d MMMM yyyy 'à' HH'h'mm");
}

/**
 * Formate une date relative
 * @example formatRelativeDate("2024-10-10") → "il y a 2 jours"
 */
export function formatRelativeDate(date: string | Date): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return formatDistanceToNow(d, { addSuffix: true, locale: fr });
}

/**
 * Formate un montant en XAF (Franc CFA)
 * @example formatAmount(5000) → "5 000 XAF"
 */
export function formatAmount(
  amount: number,
  currency = "XAF",
  locale = "fr-CM"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formate un nombre avec séparateurs
 * @example formatNumber(1500000) → "1 500 000"
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("fr-FR").format(num);
}

/**
 * Formate une durée audio en mm:ss
 * @example formatDuration(3661) → "1:01:01"
 */
export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  if (h > 0) {
    return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/**
 * Tronque un texte avec ellipsis
 * @example truncate("Long text here", 10) → "Long text…"
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1) + "…";
}

/**
 * Génère les initiales d'un nom
 * @example getInitials("Jean Paul") → "JP"
 */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
