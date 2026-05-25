// ═══════════════════════════════════════════════════════════
// CLIENT API — Vineyard Cameroun
// Instance Axios configurée pour communiquer avec le backend
// ═══════════════════════════════════════════════════════════

import axios from "axios";

// URL de base de l'API backend
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

// Instance Axios principale
const apiClient = axios.create({
  baseURL: `${API_URL}/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 secondes
});

// ── Intercepteur de requête ──────────────────────────────
// Ajoute automatiquement le token JWT si disponible
apiClient.interceptors.request.use(
  (config) => {
    // Récupérer le token depuis le localStorage (côté client uniquement)
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("accessToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Intercepteur de réponse ──────────────────────────────
// Gère les erreurs globalement
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Token expiré → rediriger vers la connexion
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (typeof window !== "undefined") {
        localStorage.removeItem("accessToken");
        window.location.href = "/connexion";
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
