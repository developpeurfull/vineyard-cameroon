"use client";
// Page d'erreur globale — Vineyard Cameroun

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6 px-8">
        <h1 className="font-headline text-4xl font-bold text-destructive">
          Une erreur est survenue
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          {error.message || "Quelque chose s'est mal passé. Veuillez réessayer."}
        </p>
        <button
          onClick={reset}
          className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-label font-bold hover:opacity-90 transition-opacity"
        >
          Réessayer
        </button>
      </div>
    </div>
  );
}
