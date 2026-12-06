# Reprise — où on en est et quoi faire maintenant

Mis à jour le 2026-12-06 (session 1, vague 0.2 en cours). À tenir à jour à chaque lot.

## État

- **Socle en place** (commit « Vague 0.1 ») : Vite + TS + Phaser, `verif`, tests, `auto`, capture ; histoire v1 (bible, 8 personnages,
  dialogues des dix premières minutes, quête 1). Aucun pack téléchargé.
- La première version du jeu (3D, Unreal) est en pause dans `Desktop/Code/Jeu_Unreal_Engine` après le verdict du propriétaire
  (`CRITIQUE_2026-12-06.md`). Elle sert de réserve d'idées et de leçons, pas de base de code.
- Quatre recherches ont été faites le 2026-12-06 (`recherche/`). Elles ont des trous, signalés « non vérifié » dans chaque fichier.

## En cours (2026-12-06, session 1)

- Fait et commité : J0-A à J0-I (sauf livraison de fin de jalon). Base graphique Kenney (planche vue, belle) ; personnages dessinés
  par code ; audio : lecteur, 20 bruitages, 22 candidates GÉNÉRÉES par script (jamais écoutées), page `/ecoute/index.html`.
- Propriétaire sur son téléphone (remote control), plus au PC. Il a trouvé les formes provisoires « moches, façon Minecraft ».
- Extrait officiel Ninja Adventure récupéré depuis GitHub (`ressources/_depot/ninja-adventure-github`, 5 tuiles, 5 persos, 4 musiques) ;
  pack complet toujours derrière itch.io.
- Fait aussi : J0-F2 (carte sous-bois de nuit avec tuiles Kenney, marche animée), J0-H2 (4 musiques Ninja dans l'écoute).
- **Le propriétaire a rejeté le pixel art 16 px** (« Pokémon Rouge, on est en 2026 »). Six propositions de style en ligne
  (préproduction 0.1.3, `/styles/`), générées en local avec SDXL (venv et cache 6,5 Go dans `Desktop/Code/_ia_locale`, hors dépôt).
  **On attend son choix de style** et ses choix de musique (`/ecoute/index.html`). Le moteur (carte texte, marche, nuit) reste valable.
- Limite connue : SDXL ne garde pas un même personnage d'une image à l'autre. Le style retenu demandera une chaîne de production
  cohérente (fiche de style, modèle ou LoRA, retouche) : c'est le premier lot après son choix.

## Prochaine action

1. À chaque compte rendu : `npm run auto` dans la copie, fusion dans main, `npm run auto` + `npm run build`, commit, cocher `PLAN.md`.
2. Après J0-F2 et J0-H2 : livraison préproduction, joueur critique sur la capture, puis lien au propriétaire.
3. Fin du jalon 0 : `npm run livrer:preprod`, ligne dans `LIVRAISONS.md`, lien au propriétaire avec les quatre demandes de `PLAN.md`.

## Commandes

| Commande | Effet |
|---|---|
| `npm run dev` | le jeu en local (rechargement à chaud) |
| `npm run build` | contrôle des types puis construction dans `dist/` |
| `npm run verif` | étage 0 : contenu contre `contenu/_schemas/` + références ; `tsx outils/verif.ts <dossier>` pour un autre dossier |
| `npm test` | étage 2 : Vitest (`tests/**/*.test.ts`) |
| `npm run auto` | choisit verif / test / build d'après `git status` |
| `npm run capture` | capture 390x844 du jeu construit (`tests/capture.png`) ; lance et arrête seul le serveur |
| `npm run preparer` | copie de travail neuve : `npm ci` puis verif et test |
| `npm run cartes` | compile `contenu/cartes/*` en JSON Tiled (`contenu/cartes/_compile/`), calcule les cases atteignables par étape, échoue si une porte se contourne ; `tsx outils/cartes.ts <dossier>` pour un autre dossier |
| `npm run rythme` | frise du rythme (`captures/rythme.txt`) : première action < 10 s, du neuf toutes les 90 s ; `tsx outils/rythme.ts <parcours.json>` |
| `npm run robot` | robot Playwright sur `dist/` : titre, toucher, case, capture `captures/robot.png` (construire avant) |

Copie de travail git (worktree ou clone) : `node_modules` n'est pas dans git. Recette essayée sous Windows (7 s) :
`npm run preparer` dans la copie. Pour la capture, les navigateurs Playwright sont installés une fois par machine
(`npx playwright install chromium`). Les fichiers non commités n'existent pas dans un worktree : commiter avant de le créer.

## Ce qui n'est pas vérifié (à lever au jalon 0)

- Les versions des outils viennent d'une recherche web du 2026-12-06, pas d'une installation.
- Le chargement des cartes Tiled dans Phaser 4, le coût des lumières sur téléphone, la recette des copies de travail git sous Windows.
- Le contenu exact du pack de base (biomes, nombre de directions des personnages) : l'archive n'a pas été ouverte.
- Aucune musique n'a été écoutée par qui que ce soit.
- Le type de téléphone du propriétaire (Android supposé).
- Les trois idées propres au jeu n'ont été testées par personne.

## Dépense par vague

| Vague | Agents | Tokens (d'après `/usage`) | Remarque |
|---|---|---|---|
| préparation du 2026-12-06 | 4 recherches | environ 430 000 au total (55 000 à 180 000 chacune) | faite par la session précédente, sur un autre compte |
| 0.1 | J0-A, J0-C (+ 3 agents perdus au changement de compte) | J0-A 62 000, J0-C 56 000 | J0-B en cours |

## Pièges déjà payés (ne pas les repayer)

- **Des tests verts ne disent rien de l'amusement.** La première version passait tous ses tests et le propriétaire l'a trouvée
  « bien nulle ». D'où la grille et le joueur critique de `QUALITE.md`.
- **Un test long tue le rythme de travail.** Une chaîne de 45 minutes a été relancée huit fois. Ici, tout ce qui dépasse trois
  minutes tourne en arrière-plan et le cœur du jeu se teste sans affichage.
- **Un agent repris trop longtemps coûte une fortune** (400 000 tokens relus à chaque tour). Agents neufs, briefs courts.
- **Documents mis à jour à la fin = documents perdus.** La machine s'est arrêtée en pleine session le 2026-12-06.
- **Une commande lourde qui n'aboutit pas : lire la mémoire avant de relancer** (voir `CLAUDE.md`, section machine).
- **Un chemin Windows écrit dans une chaîne Python ou JavaScript** (`Tools\fenetre.ps1`) a été corrompu en caractères de contrôle
  dans la documentation. Écrire les chemins avec des barres obliques ou vérifier après écriture.
- **Chemins Windows dans les expressions régulières** : un `/\/g` écrit par un agent est arrivé corrompu (`/\/g`) et a cassé `verif`. Utiliser `path.sep` et `split/join`, jamais d'antislash littéral.
- **Un message de commit avec des guillemets doubles** passé à git depuis PowerShell 5 casse la commande : pas de guillemets doubles
  dans le message, ou `git commit -F fichier`.
- **Changement de compte Claude en cours de vague** : les agents en arrière-plan meurent ou survivent sans prévenir.
  Avant de relancer un lot, arrêter l'ancien agent (sinon deux agents écrivent les mêmes fichiers).
- **Copies de travail automatiques de l'outil Agent refusées** (comparaison `c:` / `C:`). Créer la copie à la main :
  `git worktree add -b <lot> .claude/worktrees/<lot>` et donner le chemin absolu dans le brief.
- **Adresse électronique dans les commits** : la config globale de git porte l'adresse personnelle ; le dépôt a sa propre
  adresse noreply. Vérifier `git log --format=%ae` avant tout push.
- **Capture Playwright sans écran d'une page WebGL** : le 2026-12-06, la capture de la préproduction était uniformément vide (ni
  canevas ni HTML) alors que le vrai Chrome affichait tout. Une capture vide ne prouve pas un bug : vérifier dans Chrome avant.
- **Extension Chrome** : kenney.nl passe ; itch.io est refusé (« Navigation to this domain is not allowed »).
- **Vitest échoue au premier lancement après une fusion** (« Cannot read properties of undefined (reading 'config') », 7 fichiers
  en échec, « no tests ») puis passe aux relances. Vu deux fois le 2026-12-06. Relancer une fois avant de conclure ; cause à trouver (lot outils).
- **Un site qui bloque les robots ne se contourne pas** : on le note et on demande un clic au propriétaire.

## Livraison (J0-I)
- `npm run livrer:preprod` : `npm run auto`, construction avec `--base=/lumis/preprod/`, version `0.1.N` (N monte, stockée dans `outils/livraison/version.json`, écrite dans `dist/version.json` et la balise `lumis-version`), publication sur la branche `gh-pages` (jamais de force). Adresse : https://vialou07.github.io/lumis/preprod/
- `npm run livrer:prod -- --grille-verte` : même chose à la racine https://vialou07.github.io/lumis/ ; refuse sans le drapeau. Seulement sur ordre. Non essayé.
- Pièges : après livraison, commiter `outils/livraison/version.json` et ajouter la ligne dans `Docs/LIVRAISONS.md` ; le CDN met quelques secondes à servir ; le garde-fou refuse tout envoi si l'historique contient une autre adresse que la noreply ou si une donnée personnelle est dans git.

Piège (J0-E) : la capture headless WebGL vide du 2026-12-06 ne s'est pas reproduite ; `outils/navigateur.mjs` impose tout de même SwiftShader (`--use-angle=swiftshader --enable-unsafe-swiftshader`) à capture et robot. Si une capture est vide : lire la mémoire (voir CLAUDE.md) avant de relancer.
