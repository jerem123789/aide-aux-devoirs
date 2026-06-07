"use client";

import { useState, useEffect, useRef } from "react";

const DUREES = [
  { label: "5 min", minutes: 5 },
  { label: "10 min", minutes: 10 },
  { label: "15 min", minutes: 15 },
];
const PAUSE_MIN = 5;

function format(secondes) {
  const m = Math.floor(secondes / 60).toString().padStart(2, "0");
  const s = (secondes % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

// Petit bip doux en fin de minuteur (Web Audio, sans fichier externe).
function jouerBip() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.type = "sine";
    o.frequency.value = 660;
    g.gain.setValueAtTime(0.001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    o.start();
    o.stop(ctx.currentTime + 0.6);
  } catch (e) {}
}

export default function Minuteur() {
  const [mode, setMode] = useState("travail"); // "travail" | "pause"
  const [dureeMin, setDureeMin] = useState(10);
  const [restant, setRestant] = useState(10 * 60);
  const [enMarche, setEnMarche] = useState(false);
  const [fini, setFini] = useState(false);
  const intervalle = useRef(null);

  const total = (mode === "pause" ? PAUSE_MIN : dureeMin) * 60;

  // Boucle du compte à rebours.
  useEffect(() => {
    if (!enMarche) return;
    intervalle.current = setInterval(() => {
      setRestant((r) => {
        if (r <= 1) {
          clearInterval(intervalle.current);
          setEnMarche(false);
          setFini(true);
          jouerBip();
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(intervalle.current);
  }, [enMarche]);

  function choisirDuree(min) {
    setDureeMin(min);
    setMode("travail");
    setRestant(min * 60);
    setEnMarche(false);
    setFini(false);
  }

  function demarrer() {
    setFini(false);
    setEnMarche(true);
  }
  function pauseToggle() {
    setEnMarche((v) => !v);
  }
  function reset() {
    setEnMarche(false);
    setFini(false);
    setRestant(total);
  }

  function passerEnPause() {
    setMode("pause");
    setRestant(PAUSE_MIN * 60);
    setFini(false);
    setEnMarche(true);
  }
  function retourTravail() {
    setMode("travail");
    setRestant(dureeMin * 60);
    setFini(false);
    setEnMarche(false);
  }

  // Cercle de progression (SVG).
  const rayon = 90;
  const circonf = 2 * Math.PI * rayon;
  const ratio = total > 0 ? restant / total : 0;
  const offset = circonf * (1 - ratio);

  return (
    <div className="ecran centre">
      <h2 className="titre-section">
        {mode === "pause" ? "🌿 C'est la pause !" : "⏱️ Le minuteur magique"}
      </h2>

      {mode === "travail" && !enMarche && !fini && (
        <div className="choix-duree">
          {DUREES.map((d) => (
            <button
              key={d.minutes}
              className={"puce-duree" + (dureeMin === d.minutes ? " actif" : "")}
              onClick={() => choisirDuree(d.minutes)}
            >
              {d.label}
            </button>
          ))}
        </div>
      )}

      <div className="cercle-minuteur">
        <svg width="220" height="220" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r={rayon} className="cercle-fond" />
          <circle
            cx="110"
            cy="110"
            r={rayon}
            className={"cercle-avant " + (mode === "pause" ? "pause" : "travail")}
            style={{
              strokeDasharray: circonf,
              strokeDashoffset: offset,
            }}
          />
        </svg>
        <div className="minuteur-centre">
          <div className="minuteur-emoji">
            {fini ? "🎉" : mode === "pause" ? "😌" : enMarche ? "✍️" : "🧠"}
          </div>
          <div className="minuteur-temps">{format(restant)}</div>
        </div>
      </div>

      {fini ? (
        <div className="zone-boutons">
          <p className="grand-texte">
            {mode === "pause"
              ? "Pause terminée, prêt·e à repartir ?"
              : "Bravo, tu as bien travaillé ! 🌟"}
          </p>
          {mode === "travail" ? (
            <button className="btn-principal" onClick={passerEnPause}>
              🌿 Faire une pause (5 min)
            </button>
          ) : (
            <button className="btn-principal" onClick={retourTravail}>
              ✍️ Reprendre le travail
            </button>
          )}
        </div>
      ) : (
        <div className="zone-boutons">
          {!enMarche ? (
            <button className="btn-principal" onClick={demarrer}>
              ▶️ Démarrer
            </button>
          ) : (
            <button className="btn-principal" onClick={pauseToggle}>
              ⏸️ Pause
            </button>
          )}
          <button className="btn-secondaire" onClick={reset}>
            🔄 Remettre à zéro
          </button>
        </div>
      )}

      <p className="aide-texte">
        On travaille concentré·e, puis on fait une vraie pause. C'est plus facile
        comme ça !
      </p>
    </div>
  );
}
