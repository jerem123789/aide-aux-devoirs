"use client";

const ACTIVITES = [
  {
    id: "exercices",
    emoji: "🎲",
    titre: "Jouer et apprendre",
    sous: "Maths et français en petits jeux",
  },
  {
    id: "devoirs",
    emoji: "✅",
    titre: "Mes devoirs du jour",
    sous: "On les coupe en petits morceaux",
  },
  {
    id: "minuteur",
    emoji: "⏱️",
    titre: "Le minuteur magique",
    sous: "On travaille, puis on fait une pause",
  },
  {
    id: "recompenses",
    emoji: "🏆",
    titre: "Mes récompenses",
    sous: "Regarde toutes tes étoiles !",
  },
];

export default function Accueil({ prenom, setPrenom, aller }) {
  return (
    <div className="ecran">
      <div className="bulle-bienvenue">
        <div className="bulle-emoji">👋</div>
        <h1 className="bonjour">
          {prenom ? `Bonjour ${prenom} !` : "Bonjour !"}
        </h1>
        <p className="sous-titre">Qu'est-ce qu'on fait aujourd'hui ?</p>
        <input
          className="champ-prenom"
          type="text"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          placeholder="Écris ton prénom ici"
          maxLength={20}
        />
      </div>

      <div className="grille-activites">
        {ACTIVITES.map((a) => (
          <button
            key={a.id}
            className="carte-activite"
            onClick={() => aller(a.id)}
          >
            <span className="carte-emoji">{a.emoji}</span>
            <span className="carte-titre">{a.titre}</span>
            <span className="carte-sous">{a.sous}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
