# Reprise — où on en est et quoi faire maintenant

Mis à jour le 2026-12-06 (préparation du dossier). À tenir à jour à chaque lot.

## État

- **Rien n'est construit.** Le dossier contient les documents, les fiches d'agents et un dépôt git local (branche `main`).
  Aucune dépendance n'est installée, aucun dépôt distant n'existe, aucun pack n'est téléchargé.
- La première version du jeu (3D, Unreal) est en pause dans `Desktop/Code/Jeu_Unreal_Engine` après le verdict du propriétaire
  (`CRITIQUE_2026-12-06.md`). Elle sert de réserve d'idées et de leçons, pas de base de code.
- Quatre recherches ont été faites le 2026-12-06 (`recherche/`). Elles ont des trous, signalés « non vérifié » dans chaque fichier.

## En cours (2026-12-06, session 1)

- Accords du propriétaire donnés : paquets npm, téléchargement des packs, dépôt GitHub public « lumis ».
- Vague 0.1 lancée deux fois : la première coupée par un changement de compte Claude (fichiers partiels laissés, non commités),
  relancée avec des agents neufs (J0-A, J0-B, J0-C). J0-D attend les packs dans `ressources/_depot/`.
- Si la session s'arrête ici : `git status` montre le travail partiel ; relancer les lots dont le compte rendu n'est pas arrivé.

## Prochaine action

1. Vérifier ce que le propriétaire a accordé dans son premier message (`PROPRIETAIRE.md`) : installation des paquets npm,
   téléchargement des packs, dépôt GitHub public. Ce qui manque se demande une fois, au moment où ça bloque.
2. Lancer la **vague 0.1** de `PLAN.md` : les quatre briefs y sont prêts (J0-A, J0-B, J0-C, J0-D). J0-D attend les packs dans
   `ressources/_depot/` ; s'ils n'y sont pas, lancer les trois autres et le signaler.
3. À la fusion de J0-A, lancer la vague 0.2. J0-I (mise en ligne) attend l'accord pour le dépôt.
4. Fin du jalon 0 : lien de préproduction au propriétaire, avec les quatre demandes de `PLAN.md` (trois minutes pour lui).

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
- **Un site qui bloque les robots ne se contourne pas** : on le note et on demande un clic au propriétaire.
