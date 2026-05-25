import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Vineyard Cameroun",
    template: "%s | Vineyard Cameroun",
  },
  description:
    "Plateforme numérique du mouvement des Églises Vineyard Cameroun. Sermons, événements, dons en ligne et espace membre.",
  keywords: ["église", "Vineyard", "Cameroun", "chrétien", "culte", "sermons"],
  authors: [{ name: "Vineyard Cameroun" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://vineyardcameroun.org",
    siteName: "Vineyard Cameroun",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/*
          Fonts chargées via <link> — évite les problèmes Turbopack avec next/font/google.
          Les variables CSS --font-noto-serif et --font-inter sont définies dans globals.css.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,600;0,700;0,800;1,400;1,700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
