// Configuration du site Vineyard Cameroun
export const siteConfig = {
  name: "Vineyard Cameroun",
  description:
    "Plateforme numérique du mouvement des Églises Vineyard Cameroun",
  url: "https://vineyardcameroun.org",
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
  defaultLocale: "fr",
  locales: ["fr", "en"],
};
