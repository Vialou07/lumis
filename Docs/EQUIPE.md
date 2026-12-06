# L'équipe — qui fait quoi, et comment on avance de tous les côtés à la fois

Une seule session dirige : le **chef d'orchestre** (la session principale de Claude Code ouverte dans ce dossier).
Il ne code pas et n'écrit pas le contenu : il choisit les lots, écrit les briefs, lance les agents, intègre, vérifie, tient
les documents à jour et prévient le propriétaire aux jalons. Tout le reste est fait par des agents à rôle fixe
(fichiers dans `.claude/agents/`).

## Trois règles qui rendent le travail en parallèle possible

1. **Les contrats d'abord.** Le format de chaque fichier de contenu (schémas dans `contenu/_schemas/`) et la frontière entre le cœur
   du jeu et l'affichage (`src/coeur/api.ts`) sont fixés au jalon 0. Ensuite, auteurs de contenu et développeurs avancent en même
   temps sans se gêner, et l'étage 0 de `QUALITE.md` dit tout de suite si quelqu'un sort du contrat.
2. **Un dossier, un propriétaire.** Chaque agent n'écrit que dans ses dossiers (tableau ci-dessous). Deux agents ne touchent jamais
   le même fichier dans la même vague. Un besoin chez le voisin se demande au chef d'orchestre, qui en fait un lot.
3. **Des lots courts.** Un lot tient dans une seule session d'agent (visée : moins de 150 000 tokens), a un critère de réussite
   vérifiable par une commande, et se termine par un compte rendu de 15 lignes. Un lot trop gros se coupe en deux.

## Les rôles

| Agent | Ce qu'il couvre (les mots du propriétaire) | Il écrit dans | Modèle |
|---|---|---|---|
| `concepteur-jeu` | game design, gameplay, combats, originalité et nouveautés, progression | `Docs/conception/`, `contenu/` (types, attaques, espèces, règles chiffrées) | sonnet |
| `scenariste` | histoire, profondeur, intérêt, personnages, dialogues, texte des missions | `Docs/histoire/`, `contenu/personnages`, `contenu/dialogues`, `contenu/quetes` | sonnet |
| `concepteur-niveaux` | énigmes, missions sur le terrain, décors, biomes, cohérence des lieux | `contenu/cartes/`, `contenu/zones`, `contenu/enigmes`, `contenu/rencontres` | sonnet |
| `equilibreur` | difficulté, durée des combats, courbe de niveaux | les colonnes chiffrées de `contenu/` (après simulation) | sonnet |
| `dev-coeur` | code des règles : combat, capture, quêtes, sauvegarde | `src/coeur/` et ses tests | sonnet |
| `dev-monde` | code des cartes : déplacement, caméra, lumière, personnages, rencontres | `src/monde/` | sonnet |
| `dev-interface` | menus, dialogues, écran de combat, affichage tête haute | `src/interface/` | sonnet |
| `animateur` | animations, effets, transitions, retours visuels (« le jus ») | `src/jus/`, `contenu/animations` | sonnet |
| `artiste-pixel` | personnages, créatures, portraits, tuiles, icônes, palettes | `ressources/images/`, `outils/art/`, `ressources/CREDITS.md` | sonnet |
| `audio` | musique, sons, mixage, musique qui s'adapte | `ressources/audio/`, `contenu/musique`, `src/audio/` | sonnet |
| `dev-outils` | vérificateur, compilateur de cartes, simulateur, robot joueur, planche | `outils/` | sonnet |
| `testeur` | tests, bugs, reproduction, non-régression | `tests/`, `Docs/bugs.md` | sonnet |
| `joueur-critique` | juge l'amusement contre la grille du propriétaire (ne corrige rien) | `Docs/critiques/` | sonnet (un cran au-dessus aux jalons) |
| `livreur` | mise en ligne : construction, préproduction, contrôles, production, numéro de version | `outils/livraison/`, `Docs/LIVRAISONS.md` | haiku |
| `chercheur` | recherches sur le web (références, licences, techniques) | `Docs/recherche/` | sonnet |

Le « chef de projet » de sa liste, c'est le chef d'orchestre. L'« artiste 3D » devient l'artiste pixel : le jeu est en 2D.

## Une vague de travail

1. **Lire** `Docs/REPRISE.md` (où on en est) et le jalon en cours de `Docs/PLAN.md`.
2. **Choisir 3 ou 4 lots indépendants** : au mieux un de conception, un ou deux de code, un d'art ou de son. Jamais deux lots sur le même dossier.
3. **Écrire un brief par lot** (gabarit ci-dessous) et lancer les agents en même temps. Le contenu et les ressources s'écrivent
   directement, puisque chacun a son dossier. Le code se fait dans une copie de travail git séparée par agent dès que le lot J0-A
   a mis au point la recette (une copie neuve n'a pas ses dépendances) ; d'ici là, un seul agent de code à la fois.
4. **Pendant qu'ils travaillent**, le chef d'orchestre ne refait pas leur travail : il prépare la vague suivante.
5. **Intégrer** : fusionner les copies de travail une par une, lancer `npm run auto` après chaque fusion. Un échec retourne à son auteur avec le message d'erreur, pas plus.
6. **Faire juger** : si la vague change ce que le joueur voit ou entend, lancer `joueur-critique`. Ses 5 défauts deviennent des lots.
7. **Clore** : cocher `PLAN.md`, mettre à jour `REPRISE.md`, un commit. Puis vague suivante.

Fin de jalon : livraison en préproduction par `livreur`, message et notification au propriétaire avec le lien, la durée du test
et ce qui n'a jamais été vu par un humain. On n'attend pas sa réponse pour commencer les lots du jalon suivant qui ne dépendent pas d'elle.

## Gabarit de brief (dix lignes, pas plus)

```
But : <ce que le joueur pourra faire ou verra, en une phrase>
Lot : <identifiant du PLAN.md>
À lire d'abord : <2 ou 3 fichiers précis, pas « la doc »>
Tu écris dans : <dossiers>        Tu ne touches pas à : <dossiers>
Déjà décidé : <contraintes, ce qui a été écarté>
Réussi quand : <commande> passe et <fait observable>
Lignes de la grille concernées : <numéros de QUALITE.md>
Rends : 15 lignes — fait, vérifié comment, non vérifié, ce qui bloque.
```

## Quand ça coince

- Deux essais ratés sur le même problème : on arrête. Soit le lot est mal découpé (le recouper), soit il faut un modèle plus fort
  pour ce seul lot, soit c'est une décision de conception (la renvoyer à `concepteur-jeu`). Jamais de troisième essai identique.
- Un agent dont le contexte dépasse 150 000 tokens n'est pas repris : on en lance un neuf avec un brief à jour.
- Deux agents en désaccord (le scénario veut une chose, le code une autre) : le chef d'orchestre tranche en faveur de ce qui se voit
  dans la grille du propriétaire, et l'écrit dans `Docs/DECISIONS.md`.
- Un piège rencontré s'écrit une fois dans `Docs/REPRISE.md`, section pièges. Personne ne doit le payer deux fois.

## Ce que le propriétaire décide, et seulement cela

La direction (ses retours après test), les achats, les comptes et connexions, la première mise en ligne publique.
Tout le reste se décide ici, avec une ligne dans `Docs/DECISIONS.md` pour qu'il puisse revenir dessus après coup.
