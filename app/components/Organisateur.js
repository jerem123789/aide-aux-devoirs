"use client";

import { useState } from "react";
import { useLocalStorage } from "../lib/store";

// Un devoir = { id, titre, etapes:[{texte, fait}] }
export default function Organisateur({ ajouterEtoiles }) {
  const [devoirs, setDevoirs] = useLocalStorage("devoirs", []);
  const [nouveau, setNouveau] = useState("");

  function ajouterDevoir() {
    const t = nouveau.trim();
    if (!t) return;
    setDevoirs((d) => [
      ...d,
      { id: Date.now(), titre: t, etapes: [] },
    ]);
    setNouveau("");
  }

  function supprimerDevoir(id) {
    setDevoirs((d) => d.filter((x) => x.id !== id));
  }

  function ajouterEtape(id, texte) {
    const t = texte.trim();
    if (!t) return;
    setDevoirs((d) =>
      d.map((x) =>
        x.id === id
          ? { ...x, etapes: [...x.etapes, { texte: t, fait: false }] }
          : x
      )
    );
  }

  function basculerEtape(id, i) {
    setDevoirs((d) =>
      d.map((x) => {
        if (x.id !== id) return x;
        const etapes = x.etapes.map((e, k) =>
          k === i ? { ...e, fait: !e.fait } : e
        );
        const avant = x.etapes[i].fait;
        if (!avant) ajouterEtoiles(1); // une étoile quand on coche
        return { ...x, etapes };
      })
    );
  }

  return (
    <div className="ecran">
      <h2 className="titre-section">✅ Mes devoirs du jour</h2>
      <p className="aide-texte">
        Écris un devoir, puis coupe-le en petites étapes faciles.
      </p>

      <div className="ligne-ajout">
        <input
          className="champ-texte"
          value={nouveau}
          onChange={(e) => setNouveau(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && ajouterDevoir()}
          placeholder="Ex : Lire la leçon de maths"
          maxLength={60}
        />
        <button className="btn-ajout" onClick={ajouterDevoir} aria-label="Ajouter">
          ➕
        </button>
      </div>

      {devoirs.length === 0 && (
        <div className="vide">
          <div className="vide-emoji">🗒️</div>
          <p>Pas encore de devoir. Ajoute le premier !</p>
        </div>
      )}

      <div className="liste-devoirs">
        {devoirs.map((d) => (
          <DevoirCarte
            key={d.id}
            devoir={d}
            onSupprimer={() => supprimerDevoir(d.id)}
            onAjouterEtape={(t) => ajouterEtape(d.id, t)}
            onBasculer={(i) => basculerEtape(d.id, i)}
          />
        ))}
      </div>
    </div>
  );
}

function DevoirCarte({ devoir, onSupprimer, onAjouterEtape, onBasculer }) {
  const [etape, setEtape] = useState("");
  const total = devoir.etapes.length;
  const faits = devoir.etapes.filter((e) => e.fait).length;
  const termine = total > 0 && faits === total;

  return (
    <div className={"devoir-carte" + (termine ? " termine" : "")}>
      <div className="devoir-entete">
        <span className="devoir-titre">
          {termine ? "🌟 " : "📌 "}
          {devoir.titre}
        </span>
        <button className="btn-supprimer" onClick={onSupprimer} aria-label="Supprimer">
          🗑️
        </button>
      </div>

      {total > 0 && (
        <div className="mini-progress-texte">
          {faits} / {total} étapes faites {termine && "— Bravo ! 🎉"}
        </div>
      )}

      <ul className="liste-etapes">
        {devoir.etapes.map((e, i) => (
          <li key={i}>
            <label className="etape">
              <input
                type="checkbox"
                checked={e.fait}
                onChange={() => onBasculer(i)}
              />
              <span className={"etape-texte" + (e.fait ? " barre" : "")}>
                {e.texte}
              </span>
            </label>
          </li>
        ))}
      </ul>

      <div className="ligne-ajout petit">
        <input
          className="champ-texte"
          value={etape}
          onChange={(e) => setEtape(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onAjouterEtape(etape);
              setEtape("");
            }
          }}
          placeholder="Une petite étape…"
          maxLength={60}
        />
        <button
          className="btn-ajout"
          onClick={() => {
            onAjouterEtape(etape);
            setEtape("");
          }}
          aria-label="Ajouter une étape"
        >
          ➕
        </button>
      </div>
    </div>
  );
}
