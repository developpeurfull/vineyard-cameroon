// Configuration TanStack Query (React Query)
// Gestion du cache et des requêtes API côté client

import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Données considérées fraîches pendant 5 minutes
      staleTime: 5 * 60 * 1000,
      // Garder en cache pendant 10 minutes
      gcTime: 10 * 60 * 1000,
      // Réessayer 1 fois en cas d'erreur
      retry: 1,
      // Refetch au focus de la fenêtre
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
