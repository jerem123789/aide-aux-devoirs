// Générateurs d'exercices niveau CE1 / CE2 (enfant de ~8 ans).
// Thème : sorcières, dragons, mythes et légendes. Approche jeu / quête.
// Chaque exercice renvoie : { id, question, indice, reponse, choix:[...] }
// L'argument "aVue(id)" permet d'éviter de reposer la même question dans la journée.

function melanger(tableau) {
  const t = [...tableau];
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
}

function entier(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Fabrique 4 choix (la bonne réponse + 3 proches) pour des nombres.
function choixNombres(bonne) {
  const set = new Set([bonne]);
  let secu = 0;
  while (set.size < 4 && secu < 50) {
    secu++;
    const ecart = entier(1, 6) * (Math.random() < 0.5 ? -1 : 1);
    const c = bonne + ecart;
    if (c >= 0) set.add(c);
  }
  return melanger([...set]).map(String);
}

// =======================================================
//  MATHS — énigmes magiques (sorcières, dragons, trésors)
// =======================================================

function potionsAddition() {
  const a = entier(2, 15);
  const b = entier(2, 15);
  return {
    indice: "🧙‍♀️",
    question: `La sorcière prépare ${a} potions le matin et ${b} l'après-midi. Combien de potions en tout ?`,
    reponse: String(a + b),
    choix: choixNombres(a + b),
  };
}

function chauvesSourisSoustraction() {
  const a = entier(8, 20);
  const b = entier(2, a - 1);
  return {
    indice: "🦇",
    question: `${a} chauves-souris dorment dans la grotte. ${b} s'envolent. Combien en reste-t-il ?`,
    reponse: String(a - b),
    choix: choixNombres(a - b),
  };
}

function chatsNoirsMultiplication() {
  const a = entier(2, 5);
  const b = entier(2, 6);
  return {
    indice: "🐈‍⬛",
    question: `Le sorcier a ${a} chaudrons. Dans chacun se cachent ${b} chats noirs. Combien de chats en tout ?`,
    reponse: String(a * b),
    choix: choixNombres(a * b),
  };
}

function piecesOrSoustraction() {
  const a = entier(10, 25);
  const b = entier(2, a - 1);
  return {
    indice: "🪙",
    question: `Le chevalier trouve un trésor de ${a} pièces d'or. Le dragon en garde ${b}. Combien lui en reste-t-il ?`,
    reponse: String(a - b),
    choix: choixNombres(a - b),
  };
}

function etoilesAddition() {
  const a = entier(3, 18);
  const b = entier(3, 18);
  return {
    indice: "✨",
    question: `La fée allume ${a} étoiles, puis ${b} de plus. Combien d'étoiles brillent dans le ciel ?`,
    reponse: String(a + b),
    choix: choixNombres(a + b),
  };
}

function baletsMultiplication() {
  const a = entier(2, 4);
  const b = entier(2, 5);
  return {
    indice: "🧹",
    question: `${a} sorcières volent. Chacune transporte ${b} grimoires. Combien de grimoires en tout ?`,
    reponse: String(a * b),
    choix: choixNombres(a * b),
  };
}

function dragonsComparaison() {
  const a = entier(10, 99);
  let b = entier(10, 99);
  while (b === a) b = entier(10, 99);
  const bonne = a > b ? `${a}` : `${b}`;
  return {
    indice: "🐉",
    question: `Deux dragons comptent leurs écailles : l'un en a ${a}, l'autre ${b}. Lequel en a le plus ?`,
    reponse: bonne,
    choix: melanger([String(a), String(b)]),
  };
}

function citrouillesDouble() {
  const a = entier(2, 12);
  return {
    indice: "🎃",
    question: `Il y a ${a} citrouilles magiques. Un sortilège les fait doubler ! Combien y en a-t-il maintenant ?`,
    reponse: String(a * 2),
    choix: choixNombres(a * 2),
  };
}

function araigneesAddition() {
  const a = entier(4, 16);
  const b = entier(4, 16);
  return {
    indice: "🕷️",
    question: `${a} araignées tissent une toile, ${b} autres les rejoignent. Combien d'araignées en tout ?`,
    reponse: String(a + b),
    choix: choixNombres(a + b),
  };
}

function lunesMancante() {
  const total = entier(10, 18);
  const a = entier(2, total - 2);
  return {
    indice: "🌙",
    question: `Le loup-garou doit hurler ${total} fois. Il a déjà hurlé ${a} fois. Combien de fois encore ?`,
    reponse: String(total - a),
    choix: choixNombres(total - a),
  };
}

const MATHS = [
  potionsAddition,
  chauvesSourisSoustraction,
  chatsNoirsMultiplication,
  piecesOrSoustraction,
  etoilesAddition,
  baletsMultiplication,
  dragonsComparaison,
  citrouillesDouble,
  araigneesAddition,
  lunesMancante,
];

// =======================================================
//  FRANÇAIS — mots, créatures, mythes et légendes
// =======================================================
const FRANCAIS_BANQUE = [
  // --- Orthographe de mots magiques (avec indice emoji) ---
  { question: "Comment s'écrit ce mot magique ?", indice: "🧙‍♀️", reponse: "sorcière", choix: ["sorcière", "sorcierre", "sorsière", "sorcier"] },
  { question: "Comment s'écrit ce mot magique ?", indice: "🐉", reponse: "dragon", choix: ["dragon", "dragont", "drageon", "drahon"] },
  { question: "Comment s'écrit ce mot magique ?", indice: "🧹", reponse: "balai", choix: ["balai", "balet", "ballai", "balais"] },
  { question: "Comment s'écrit ce mot magique ?", indice: "🪄", reponse: "baguette", choix: ["baguette", "bagette", "baghette", "baguète"] },
  { question: "Comment s'écrit ce mot magique ?", indice: "🏰", reponse: "château", choix: ["château", "chateau", "châtau", "chàteau"] },
  { question: "Comment s'écrit ce mot magique ?", indice: "🎃", reponse: "citrouille", choix: ["citrouille", "sitrouille", "citrouye", "citrouile"] },
  { question: "Comment s'écrit ce mot magique ?", indice: "👻", reponse: "fantôme", choix: ["fantôme", "fantome", "fantôm", "phantôme"] },
  { question: "Comment s'écrit ce mot magique ?", indice: "🦄", reponse: "licorne", choix: ["licorne", "licorn", "lycorne", "licaurne"] },
  { question: "Comment s'écrit ce mot magique ?", indice: "🧪", reponse: "potion", choix: ["potion", "pocion", "potiont", "pottion"] },
  { question: "Comment s'écrit ce mot magique ?", indice: "🧚", reponse: "fée", choix: ["fée", "fé", "fées", "faie"] },
  { question: "Comment s'écrit ce mot magique ?", indice: "🐺", reponse: "loup", choix: ["loup", "lou", "loux", "loupe"] },
  { question: "Comment s'écrit ce mot magique ?", indice: "🌙", reponse: "lune", choix: ["lune", "lunne", "luns", "lhune"] },

  // --- Créatures & légendes (culture, façon devinette) ---
  { question: "🔥 Quelle créature des légendes souffle du feu ?", reponse: "le dragon", choix: ["le dragon", "la licorne", "le lutin", "la fée"] },
  { question: "🧹 Qui vole dans le ciel sur un balai ?", reponse: "la sorcière", choix: ["la sorcière", "le chevalier", "le roi", "le dragon"] },
  { question: "🦄 Quel animal magique a une corne sur le front ?", reponse: "la licorne", choix: ["la licorne", "le dragon", "l'ogre", "le troll"] },
  { question: "🌕 Quelle créature se transforme les soirs de pleine lune ?", reponse: "le loup-garou", choix: ["le loup-garou", "la fée", "le nain", "la sirène"] },
  { question: "👻 Qui est tout blanc et fait « Bouh ! » ?", reponse: "le fantôme", choix: ["le fantôme", "le géant", "la sorcière", "le dragon"] },
  { question: "🧜‍♀️ Quelle créature vit dans la mer, moitié femme moitié poisson ?", reponse: "la sirène", choix: ["la sirène", "la fée", "la licorne", "la sorcière"] },
  { question: "🗡️ Qui combat le dragon pour sauver le château ?", reponse: "le chevalier", choix: ["le chevalier", "le lutin", "la fée", "le fantôme"] },
  { question: "🧌 Quel grand monstre vit sous les ponts dans les légendes ?", reponse: "le troll", choix: ["le troll", "la licorne", "la fée", "le poney"] },
  { question: "⚡ Dans les mythes grecs, quel dieu lance la foudre ?", reponse: "Zeus", choix: ["Zeus", "Hercule", "Merlin", "Pégase"] },
  { question: "🐴 Quel cheval ailé vole dans les mythes grecs ?", reponse: "Pégase", choix: ["Pégase", "le dragon", "la licorne", "le centaure"] },
  { question: "🧙‍♂️ Comment s'appelle le célèbre magicien des légendes du roi Arthur ?", reponse: "Merlin", choix: ["Merlin", "Zeus", "Hercule", "Gandalf"] },

  // --- Contraires & synonymes (thème) ---
  { question: "Quel est le contraire de GRAND, comme un géant et un lutin ?", reponse: "petit", choix: ["petit", "gros", "long", "fort"] },
  { question: "Quel est le contraire de JOUR, le moment préféré des sorcières ?", reponse: "nuit", choix: ["nuit", "soir", "matin", "midi"] },
  { question: "Quel mot veut dire la même chose que EFFRAYANT ?", reponse: "terrifiant", choix: ["terrifiant", "rigolo", "gentil", "joyeux"] },
  { question: "Quel mot veut dire la même chose que MAGIQUE ?", reponse: "ensorcelé", choix: ["ensorcelé", "normal", "ennuyeux", "cassé"] },

  // --- Grammaire / lecture (thème) ---
  { question: "Quel est le pluriel de UN HIBOU (l'oiseau de la sorcière) ?", reponse: "des hiboux", choix: ["des hiboux", "des hibous", "des hibeaux", "des hibou"] },
  { question: "Quel est le pluriel de UN CHEVAL du chevalier ?", reponse: "des chevaux", choix: ["des chevaux", "des chevals", "des cheveaux", "des chevau"] },
  { question: "Dans « Le dragon vole. », quel mot dit l'action ?", reponse: "vole", choix: ["vole", "dragon", "le", "."] },
  { question: "Combien de syllabes dans SOR-CIÈ-RE ?", reponse: "3", choix: ["3", "2", "4", "1"] },
  { question: "Combien de syllabes dans DRA-GON ?", reponse: "2", choix: ["2", "3", "1", "4"] },
  { question: "Quel mot est l'intrus (pas une créature magique) ?", reponse: "tabouret", choix: ["tabouret", "licorne", "dragon", "fée"] },
  { question: "Quel objet utilise la sorcière pour ses potions ?", reponse: "le chaudron", choix: ["le chaudron", "le ballon", "le cartable", "la fourchette"] },
  { question: "Par quelle lettre commence le mot SORTILÈGE ?", reponse: "S", choix: ["S", "C", "Z", "T"] },
];

// =======================================================
//  Génération avec anti-répétition (aVue = id déjà vu aujourd'hui)
// =======================================================
export function genererExercice(matiere, aVue = () => false) {
  if (matiere === "francais") {
    let indices = FRANCAIS_BANQUE.map((_, i) => i).filter((i) => !aVue("fr-" + i));
    // Si tout a été vu aujourd'hui, on recommence avec toute la banque.
    if (indices.length === 0) indices = FRANCAIS_BANQUE.map((_, i) => i);
    const i = indices[entier(0, indices.length - 1)];
    const q = FRANCAIS_BANQUE[i];
    return {
      id: "fr-" + i,
      question: q.question,
      indice: q.indice || null,
      reponse: q.reponse,
      choix: melanger(q.choix),
    };
  }

  // Maths : on génère, et on évite (autant que possible) une question déjà vue.
  for (let essai = 0; essai < 40; essai++) {
    const gen = MATHS[entier(0, MATHS.length - 1)];
    const ex = gen();
    const id = "ma-" + ex.question;
    if (!aVue(id)) return { ...ex, id };
  }
  const gen = MATHS[entier(0, MATHS.length - 1)];
  const ex = gen();
  return { ...ex, id: "ma-" + ex.question };
}

// Messages d'encouragement, façon quête magique (toujours bienveillants).
export const BRAVO = [
  "Bravo, apprenti sorcier ! 🎉",
  "Magie réussie ! ✨",
  "Sortilège parfait ! 🪄",
  "Génial ! 🌟",
  "Tu maîtrises la magie ! 💫",
  "Quelle puissance ! 🚀",
];

export const ESSAIE_ENCORE = [
  "Presque ! Relance le sort 😊",
  "Pas grave, réessaie !",
  "Tu y es presque, petit magicien !",
  "Concentre ta magie, tu peux y arriver !",
];
