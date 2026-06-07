# 📚 Mes devoirs en s'amusant

Application web d'aide aux devoirs **pensée pour une enfant de 8 ans avec un TDAH**.
Interface douce, peu de distractions, gros boutons, récompenses immédiates et
sessions courtes pour respecter l'attention.

## Ce que fait l'application

- **🎲 Jouer et apprendre** — petits exercices de **maths** (additions, soustractions, tables, comparaisons) et de **français** (orthographe, contraires, lecture). Séries de 5 questions seulement, avec encouragements et possibilité de réessayer sans jamais être « puni ».
- **✅ Mes devoirs du jour** — on note un devoir puis on le coupe en **petites étapes** à cocher. Chaque étape cochée donne une étoile.
- **⏱️ Le minuteur magique** — minuteur type Pomodoro adapté enfant (5/10/15 min de travail puis pause de 5 min), avec cercle visuel et petit son doux.
- **🏆 Mes récompenses** — les étoiles s'accumulent et débloquent des badges. Tout est sauvegardé sur l'appareil (aucun compte, aucune donnée envoyée sur Internet).

Conçue « mobile d'abord » : fonctionne très bien sur tablette ou téléphone.

## Tester sur ton ordinateur (facultatif)

Il faut [Node.js](https://nodejs.org) installé (version 18 ou plus).

```bash
npm install
npm run dev
```

Puis ouvre http://localhost:3000

## 🚀 Mettre en ligne avec GitHub + Vercel

### Étape 1 — Mettre le projet sur GitHub

1. Crée un compte sur https://github.com (gratuit).
2. Clique sur **New repository**, nomme-le par exemple `aide-aux-devoirs`, laisse-le **Public** ou **Private**, puis **Create repository**.
3. Le plus simple : sur la page du dépôt vide, clique **uploading an existing file** et **glisse-dépose tout le contenu de ce dossier** (sauf `node_modules` s'il existe). Clique **Commit changes**.

   *Ou*, si tu connais la ligne de commande :
   ```bash
   git init
   git add .
   git commit -m "Première version"
   git branch -M main
   git remote add origin https://github.com/TON-PSEUDO/aide-aux-devoirs.git
   git push -u origin main
   ```

### Étape 2 — Déployer sur Vercel

1. Va sur https://vercel.com et connecte-toi **avec ton compte GitHub** (bouton « Continue with GitHub »).
2. Clique **Add New… → Project**.
3. Choisis le dépôt `aide-aux-devoirs` puis **Import**.
4. Vercel détecte automatiquement **Next.js** — tu n'as **rien à configurer**. Clique **Deploy**.
5. Attends une minute. 🎉 Tu obtiens une adresse du type `https://aide-aux-devoirs.vercel.app` à ouvrir sur n'importe quel appareil.

À chaque fois que tu modifies le code sur GitHub, Vercel met le site à jour tout seul.

## Personnaliser

- **Ajouter des questions de français** : ouvre `app/lib/exercices.js` et complète la liste `FRANCAIS_BANQUE`.
- **Changer la difficulté des maths** : dans le même fichier, ajuste les nombres dans `additionFacile`, `soustractionFacile`, `tableMultiplication`.
- **Changer les durées du minuteur** : `app/components/Minuteur.js`, tableau `DUREES`.
- **Changer les badges** : `app/lib/store.js`, tableau `BADGES`.
- **Changer les couleurs** : `app/globals.css`, section `:root` en haut.

## Notes pour les parents

- Aucune publicité, aucun compte, aucune collecte de données. Tout reste dans le
  navigateur de l'appareil utilisé.
- Les choix de design (sessions courtes, une seule chose à l'écran, retours
  positifs, pauses) suivent des principes courants d'accompagnement du TDAH,
  mais ne remplacent pas l'avis d'un professionnel.
