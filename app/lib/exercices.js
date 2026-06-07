// Générateurs d'exercices niveau CE1 / CE2 (enfant de ~8 ans).
// Chaque exercice renvoie : { question, reponse, choix:[...] }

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
  while (set.size < 4) {
    const ecart = entier(1, 5) * (Math.random() < 0.5 ? -1 : 1);
    const c = bonne + ecart;
    if (c >= 0) set.add(c);
  }
  return melanger([...set]).map(String);
}

// ---------- MATHS ----------
function additionFacile() {
  const a = entier(1, 20);
  const b = entier(1, 20);
  return {
    question: `${a} + ${b} = ?`,
    reponse: String(a + b),
    choix: choixNombres(a + b),
  };
}

function soustractionFacile() {
  const a = entier(5, 20);
  const b = entier(1, a);
  return {
    question: `${a} - ${b} = ?`,
    reponse: String(a - b),
    choix: choixNombres(a - b),
  };
}

function tableMultiplication() {
  const a = entier(2, 5);
  const b = entier(2, 9);
  return {
    question: `${a} × ${b} = ?`,
    reponse: String(a * b),
    choix: choixNombres(a * b),
  };
}

function compareNombres() {
  const a = entier(0, 99);
  let b = entier(0, 99);
  while (b === a) b = entier(0, 99);
  const bonne = a > b ? `${a}` : `${b}`;
  return {
    question: `Quel est le plus grand nombre ?`,
    reponse: bonne,
    choix: melanger([String(a), String(b)]),
  };
}

const MATHS = [additionFacile, soustractionFacile, tableMultiplication, compareNombres];

// ---------- FRANÇAIS ----------
// Banque de questions de vocabulaire / orthographe / lecture.
const FRANCAIS_BANQUE = [
  { question: "Comment s'écrit ce mot ?", indice: "🐱", reponse: "chat", choix: ["chat", "chah", "cha", "chatt"] },
  { question: "Comment s'écrit ce mot ?", indice: "🏠", reponse: "maison", choix: ["maison", "mèson", "maizon", "maisson"] },
  { question: "Comment s'écrit ce mot ?", indice: "🌳", reponse: "arbre", choix: ["arbre", "arbr", "arbe", "harbre"] },
  { question: "Comment s'écrit ce mot ?", indice: "🌞", reponse: "soleil", choix: ["soleil", "soleie", "solei", "soley"] },
  { question: "Comment s'écrit ce mot ?", indice: "🐶", reponse: "chien", choix: ["chien", "chein", "chiens", "chian"] },
  { question: "Quel mot est le contraire de GRAND ?", reponse: "petit", choix: ["petit", "gros", "long", "haut"] },
  { question: "Quel mot est le contraire de JOUR ?", reponse: "nuit", choix: ["nuit", "soir", "matin", "midi"] },
  { question: "Quel mot est le contraire de CHAUD ?", reponse: "froid", choix: ["froid", "tiède", "doux", "brûlant"] },
  { question: "Quel mot veut dire la même chose que CONTENT ?", reponse: "heureux", choix: ["heureux", "triste", "fâché", "fatigué"] },
  { question: "Quel est le pluriel de UN CHEVAL ?", reponse: "des chevaux", choix: ["des chevaux", "des chevals", "des cheveaux", "des chevau"] },
  { question: "Quel mot commence par la lettre B ?", reponse: "ballon", choix: ["ballon", "table", "soleil", "pomme"] },
  { question: "Dans la phrase, quel est le mot qui dit une action ? « Le chat dort. »", reponse: "dort", choix: ["dort", "chat", "le", "."] },
  { question: "Combien y a-t-il de syllabes dans CHO-CO-LAT ?", reponse: "3", choix: ["3", "2", "4", "1"] },
  { question: "Quel mot est bien écrit ?", reponse: "fleur", choix: ["fleur", "fleure", "flèr", "fleurr"] },
  { question: "Quel mot est un animal ?", reponse: "lapin", choix: ["lapin", "chaise", "voiture", "banane"] },
];

function questionFrancais() {
  const q = FRANCAIS_BANQUE[entier(0, FRANCAIS_BANQUE.length - 1)];
  return {
    question: q.indice ? `${q.question}` : q.question,
    indice: q.indice || null,
    reponse: q.reponse,
    choix: melanger(q.choix),
  };
}

export function genererExercice(matiere) {
  if (matiere === "francais") return questionFrancais();
  // maths par défaut
  const gen = MATHS[entier(0, MATHS.length - 1)];
  const ex = gen();
  return { ...ex, indice: null };
}

// Messages d'encouragement (toujours bienveillants).
export const BRAVO = [
  "Bravo ! 🎉",
  "Super ! ⭐",
  "Génial ! 👏",
  "Trop fort ! 💪",
  "Magnifique ! 🌟",
  "Tu assures ! 🚀",
];

export const ESSAIE_ENCORE = [
  "Presque ! On réessaie ? 😊",
  "Pas grave, essaie encore !",
  "Tu y es presque !",
  "Réfléchis bien, tu peux y arriver !",
];
