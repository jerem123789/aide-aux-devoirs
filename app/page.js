"use client";

import { useState } from "react";
import { useLocalStorage, useRecompenses } from "./lib/store";
import Accueil from "./components/Accueil";
import Exercices from "./components/Exercices";
import Organisateur from "./components/Organisateur";
import Minuteur from "./components/Minuteur";
import Recompenses from "./components/Recompenses";

const ONGLETS = [
  { id: "accueil", emoji: "🏠", label: "Accueil" },
  { id: "exercices", emoji: "🎲", label: "Jouer" },
  { id: "devoirs", emoji: "✅", label: "Mes devoirs" },
  { id: "minuteur", emoji: "⏱️", label: "Minuteur" },
  { id: "recompenses", emoji: "🏆", label: "Récompenses" },
];

export default function Page() {
  const [onglet, setOnglet] = useState("accueil");
  const [prenom, setPrenom] = useLocalStorage("prenom", "");
  const { etoiles, ajouterEtoiles } = useRecompenses();

  return (
    <div className="app">
      <header className="entete">
        <span className="titre-app">📚 Mes devoirs</span>
        <span className="compteur-etoiles" title="Tes étoiles">
          ⭐ {etoiles}
        </span>
      </header>

      <main className="contenu">
        {onglet === "accueil" && (
          <Accueil
            prenom={prenom}
            setPrenom={setPrenom}
            aller={setOnglet}
          />
        )}
        {onglet === "exercices" && (
          <Exercices ajouterEtoiles={ajouterEtoiles} />
        )}
        {onglet === "devoirs" && (
          <Organisateur ajouterEtoiles={ajouterEtoiles} />
        )}
        {onglet === "minuteur" && <Minuteur />}
        {onglet === "recompenses" && <Recompenses etoiles={etoiles} />}
      </main>

      <nav className="barre-nav">
        {ONGLETS.map((o) => (
          <button
            key={o.id}
            className={"nav-btn" + (onglet === o.id ? " actif" : "")}
            onClick={() => setOnglet(o.id)}
            aria-label={o.label}
          >
            <span className="nav-emoji">{o.emoji}</span>
            <span className="nav-label">{o.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
