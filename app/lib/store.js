"use client";

import { useState, useEffect, useCallback } from "react";

// Petit hook de stockage local, sûr côté serveur (SSR).
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [ready, setReady] = useState(false);

  // On lit la valeur sauvegardée une fois côté navigateur.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw != null) setValue(JSON.parse(raw));
    } catch (e) {
      // on ignore : on garde la valeur par défaut
    }
    setReady(true);
  }, [key]);

  // On sauvegarde à chaque changement.
  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }, [key, value, ready]);

  return [value, setValue, ready];
}

// Hook partagé pour les étoiles et les badges (récompenses).
export function useRecompenses() {
  const [etoiles, setEtoiles, ready] = useLocalStorage("etoiles", 0);

  const ajouterEtoiles = useCallback(
    (n) => setEtoiles((v) => Math.max(0, v + n)),
    [setEtoiles]
  );

  return { etoiles, ajouterEtoiles, ready };
}

// Liste des badges débloqués selon le nombre d'étoiles.
export const BADGES = [
  { seuil: 5, emoji: "🌱", nom: "Petite pousse" },
  { seuil: 15, emoji: "⭐", nom: "Étoile montante" },
  { seuil: 30, emoji: "🚀", nom: "Fusée" },
  { seuil: 50, emoji: "🏆", nom: "Champion·ne" },
  { seuil: 80, emoji: "👑", nom: "Super cerveau" },
  { seuil: 120, emoji: "🦸", nom: "Héros des devoirs" },
];
