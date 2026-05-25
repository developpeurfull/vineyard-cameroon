// Utilitaire pour fusionner les classes Tailwind CSS
// Combine clsx (classes conditionnelles) + tailwind-merge (résolution conflits)
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
