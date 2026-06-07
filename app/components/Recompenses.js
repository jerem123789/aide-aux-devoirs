"use client";

import { BADGES } from "../lib/store";

export default function Recompenses({ etoiles }) {
  const prochain = BADGES.find((b) => etoiles < b.seuil);
  const reste = prochain ? prochain.seuil - etoiles : 0;

  return (
    <div className="ecran">
      <h2 className="titre-section">🏆 Mes récompenses</h2>

      <div className="grand-compteur">
        <span className="grand-compteur-emoji">⭐</span>
        <span className="grand-compteur-nombre">{etoiles}</span>
        <span className="grand-compteur-label">étoiles gagnées</span>
      </div>

      {prochain ? (
        <p className="aide-texte centre-texte">
          Plus que <strong>{reste}</strong> étoile{reste > 1 ? "s" : ""} pour
          débloquer le badge {prochain.emoji} {prochain.nom} !
        </p>
      ) : (
        <p className="aide-texte centre-texte">
          Incroyable, tu as débloqué tous les badges ! 👑
        </p>
      )}

      <div className="grille-badges">
        {BADGES.map((b) => {
          const debloque = etoiles >= b.seuil;
          return (
            <div
              key={b.seuil}
              className={"badge-carte" + (debloque ? " debloque" : " verrouille")}
            >
              <span className="badge-emoji">{debloque ? b.emoji : "🔒"}</span>
              <span className="badge-nom">{b.nom}</span>
              <span className="badge-seuil">{b.seuil} ⭐</span>
            </div>
          );
        })}
      </div>

      <p className="aide-texte centre-texte">
        Tu gagnes des étoiles en jouant aux exercices et en cochant tes devoirs.
        Continue comme ça ! 💪
      </p>
    </div>
  );
}
