// Page 404 — Vineyard Cameroun
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6 px-8">
        <h1 className="font-headline text-8xl font-extrabold text-primary">
          404
        </h1>
        <h2 className="font-headline text-2xl font-bold text-foreground">
          Page introuvable
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          La page que vous cherchez n&apos;existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-label font-bold hover:opacity-90 transition-opacity"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}
