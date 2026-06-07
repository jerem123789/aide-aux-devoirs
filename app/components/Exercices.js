"use client";

import { useState } from "react";
import { genererExercice, BRAVO, ESSAIE_ENCORE } from "../lib/exercices";
import { useMemoireDuJour } from "../lib/store";

const TOTAL = 5; // 5 questions par série : court, adapté à l'attention

function piocher(liste) {
  return liste[Math.floor(Math.random() * liste.length)];
}

export default function Exercices({ ajouterEtoiles }) {
  const [matiere, setMatiere] = useState(null); // null | "maths" | "francais"
  const [ex, setEx] = useState(null);
  const [numero, setNumero] = useState(1);
  const [bonnes, setBonnes] = useState(0);
  const [retour, setRetour] = useState(null); // {ok, message, choix}
  const [fini, setFini] = useState(false);

  // Mémoire des questions déjà vues aujourd'hui (pas de répétition dans la journée).
  const { aVue, marquerVue } = useMemoireDuJour();

  // Génère une question pas encore vue aujourd'hui et la mémorise.
  function tirerExercice(m) {
    const e = genererExercice(m, aVue);
    marquerVue(e.id);
    return e;
  }

  function commencer(m) {
    setMatiere(m);
    setEx(tirerExercice(m));
    setNumero(1);
    setBonnes(0);
    setRetour(null);
    setFini(false);
  }

  function repondre(choix) {
    if (retour && retour.bloque) return;
    const ok = choix === ex.reponse;
    if (ok) {
      setRetour({ ok: true, message: piocher(BRAVO), choix, bloque: true });
      setBonnes((b) => b + 1);
      ajouterEtoiles(1);
      setTimeout(suivant, 1100);
    } else {
      // On laisse réessayer : pas de punition, juste un encouragement.
      setRetour({ ok: false, message: piocher(ESSAIE_ENCORE), choix, bloque: false });
    }
  }

  function suivant() {
    if (numero >= TOTAL) {
      setFini(true);
      ajouterEtoiles(2); // bonus de fin de série
      return;
    }
    setEx(tirerExercice(matiere));
    setNumero((n) => n + 1);
    setRetour(null);
  }

  // --- Écran de choix de la matière ---
  if (!matiere) {
    return (
      <div className="ecran">
        <h2 className="titre-section">🪄 Choisis ta quête !</h2>
        <div className="grille-activites">
          <button className="carte-activite couleur-maths" onClick={() => commencer("maths")}>
            <span className="carte-emoji">🧪</span>
            <span className="carte-titre">La potion des nombres</span>
            <span className="carte-sous">Énigmes magiques de calcul</span>
          </button>
          <button className="carte-activite couleur-francais" onClick={() => commencer("francais")}>
            <span className="carte-emoji">📜</span>
            <span className="carte-titre">Le grimoire des mots</span>
            <span className="carte-sous">Sorcières, dragons et légendes</span>
          </button>
        </div>
      </div>
    );
  }

  // --- Écran de fin de série ---
  if (fini) {
    return (
      <div className="ecran centre">
        <div className="celebration">
          <div className="celebration-emoji">🏆</div>
          <h2 className="titre-section">Quête réussie !</h2>
          <p className="grand-texte">
            Tu as gagné {bonnes} / {TOTAL} défis magiques
          </p>
          <p className="etoiles-gagnees">Des étoiles de plus dans ton grimoire ⭐</p>
          <div className="boutons-fin">
            <button className="btn-principal" onClick={() => commencer(matiere)}>
              🪄 Nouvelle quête
            </button>
            <button className="btn-secondaire" onClick={() => setMatiere(null)}>
              ↩️ Changer
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Écran de question ---
  return (
    <div className="ecran">
      <div className="progression">
        <span className="badge-progress">
          Question {numero} / {TOTAL}
        </span>
        <div className="barre-progress">
          <div
            className="barre-progress-remplie"
            style={{ width: `${(numero - 1) / TOTAL * 100}%` }}
          />
        </div>
      </div>

      <div className="carte-question">
        {ex.indice && <div className="indice-emoji">{ex.indice}</div>}
        <h2 className={"question-texte" + (ex.question.length > 28 ? " longue" : "")}>
          {ex.question}
        </h2>
      </div>

      <div className="grille-choix">
        {ex.choix.map((c) => {
          let cls = "btn-choix";
          if (c.length > 8) cls += " texte-long";
          if (retour && retour.choix === c) {
            cls += retour.ok ? " bon" : " presque";
          }
          return (
            <button
              key={c}
              className={cls}
              onClick={() => repondre(c)}
              disabled={retour && retour.bloque}
            >
              {c}
            </button>
          );
        })}
      </div>

      {retour && (
        <div className={"message-retour " + (retour.ok ? "ok" : "encore")}>
          {retour.message}
        </div>
      )}

      <button className="lien-quitter" onClick={() => setMatiere(null)}>
        ↩️ Arrêter
      </button>
    </div>
  );
}
