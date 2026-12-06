# Plan — les jalons, les lots, l'ordre

Règle : un jalon se termine par un test du propriétaire sur son téléphone (cinq à dix minutes). On ne produit pas de contenu en
masse avant que le jalon 1 ait dit si la direction est la bonne. Les lots d'une même vague se lancent en même temps (`EQUIPE.md`).
Cocher les cases au fil de l'eau ; noter la dépense réelle de chaque vague dans `REPRISE.md`.

## Jalon 0 — Le socle

**Ce que le propriétaire verra** : un lien qui s'ouvre sur son téléphone ; un personnage qui marche dans le noir avec sa lueur,
de la musique, la barre du bas ; une page d'écoute pour choisir les musiques.
**Ce que l'équipe y gagne** : tous les étages de vérification tournent ; les contrats sont fixés ; la conception est écrite.

### Vague 0.1 (quatre lots, aucun ne dépend d'un autre)

- [x] **J0-A** `dev-outils` — squelette du projet et contrats
- [x] **J0-B** `concepteur-jeu` — système de jeu, version 1
- [x] **J0-C** `scenariste` — histoire et personnages, version 1
- [x] **J0-D** `artiste-pixel` — inventaire du pack de base, palette, crédits (attend les téléchargements : `PROPRIETAIRE.md`)

Briefs prêts à envoyer :

```
But : un projet Vite + TypeScript + Phaser qui se lance, avec l'arborescence, les contrats et les étages 0 et 2 en état de marche.
Lot : J0-A
À lire d'abord : Docs/TECHNIQUE.md, Docs/QUALITE.md (section 1), Docs/recherche/TECHNIQUE.md (recommandation et pièges)
Tu écris dans : la racine (package.json, configuration), src/coeur/api.ts, contenu/_schemas/, outils/, tests/   Tu ne touches pas à : Docs/ (sauf REPRISE.md, section pièges)
Déjà décidé : versions de Docs/TECHNIQUE.md ; le cœur ne dépend ni de Phaser ni du navigateur ; hasard semé ; contenu en JSON.
Réussi quand : `npm run verif`, `npm test` et `npm run auto` passent sur un contenu d'exemple minimal, `npm run dev` affiche une scène vide en taille de téléphone, et la recette des copies de travail git (dépendances) est écrite et essayée.
Lignes de la grille concernées : aucune directement (outillage).
Rends : 15 lignes — fait, vérifié comment, non vérifié, ce qui bloque.
```

```
But : les règles du jeu sur trois pages, assez précises pour être codées et simulées, et les premières données.
Lot : J0-B
À lire d'abord : Docs/DIRECTION.md, Docs/CRITIQUE_2026-12-06.md, Docs/recherche/INSPIRATIONS.md (les 12 règles et la section sur l'ennui)
Tu écris dans : Docs/conception/, contenu/ (types, attaques, espèces)   Tu ne touches pas à : src/, Docs/histoire/
Déjà décidé : les trois idées propres au jeu (couleurs, duo meneur et soutien, apprivoisement) ; combats de 30 à 45 s ; pas de corvée.
Réussi quand : le schéma d'efficacité tient sur six couleurs et se devine ; un combat type est déroulé tour par tour avec ses décisions ; l'apprivoisement est décrit geste par geste ; 12 espèces en 4 familles et 20 attaques sont en données ; chaque règle dit comment on la mesurera au simulateur.
Lignes de la grille concernées : 4, 9, 11.
Rends : 15 lignes — fait, ce qui reste un pari, ce que tu veux voir tester en premier.
```

```
But : une histoire qui donne envie de connaître la suite, et des personnages qu'on reconnaît.
Lot : J0-C
À lire d'abord : Docs/DIRECTION.md (sections histoire et dix premières minutes), Docs/CRITIQUE_2026-12-06.md, Docs/recherche/INSPIRATIONS.md (personnages, dialogues)
Tu écris dans : Docs/histoire/, contenu/personnages, contenu/dialogues   Tu ne touches pas à : src/, Docs/conception/
Déjà décidé : île sans lumière, gardiens endormis, Solarion, ton doux tous publics ; répliques de 12 mots au plus ; tout est original.
Réussi quand : la bible tient sur deux pages (la question centrale, sa réponse, trois retournements, le fil des chapitres) ; 8 fiches de personnages (silhouette, rôle visible, désir, défaut, façon de parler, trois répliques d'exemple) ; le texte des dix premières minutes suit la frise de DIRECTION.md.
Lignes de la grille concernées : 1, 7, 10.
Rends : 15 lignes — la question centrale en une phrase, les personnages en une ligne chacun, ce qui reste ouvert.
```

```
But : savoir exactement ce que contient le pack de base et le rendre utilisable, avec une palette à nous.
Lot : J0-D
À lire d'abord : Docs/recherche/ASSETS_AUDIO.md, Docs/DIRECTION.md (section image et son)
Tu écris dans : ressources/, outils/art/   Tu ne touches pas à : src/, contenu/
Déjà décidé : un seul pack de base (CC0) pour la cohérence ; archives brutes dans ressources/_depot/ (jamais commitées) ; aucune ressource sans ligne dans ressources/CREDITS.md.
Réussi quand : un inventaire dit ce que le pack fournit par biome et ce qui manque ; la palette commune est fixée ; une planche montre 10 personnages distincts avec leur portrait et les tuiles d'une forêt, d'un village et d'un intérieur ; les musiques candidates sont classées par situation avec tempo, durée et raccord de boucle mesurés.
Lignes de la grille concernées : 1, 2, 3.
Rends : 15 lignes — ce qu'on a, ce qui manque, ce qui demande le propriétaire.
```

### Vague 0.2 (après la fusion de J0-A)

- [x] **J0-E** `dev-outils` — compilateur de cartes en texte, calcul de ce qui est atteignable, robot joueur et frise du rythme (squelettes)
- [x] **J0-F** `dev-monde` — une carte affichée, déplacement au toucher, caméra, obscurité et lueur ; mesure du coût des lumières
- [x] **J0-G** `dev-interface` — écran-titre, barre du bas, boîte de dialogue, manifeste d'installation, message d'installation pour iPhone
- [x] **J0-H** `audio` — lecteur de musique et de sons (déblocage au premier toucher, formats m4a et mp3), page d'écoute des candidates
- [x] **J0-I** `livreur` — chaîne préproduction et production sur GitHub Pages (attend l'accord du propriétaire pour le dépôt public)

**Sortie du jalon 0** : lien de préproduction envoyé. Demandes au propriétaire : ouvrir le lien, l'installer sur l'écran d'accueil,
choisir ses musiques sur la page d'écoute, dire quel téléphone il a. Trois minutes.

## Jalon 1 — La tranche de cinq minutes (le test de la direction)

**Ce que le propriétaire jouera** : les cinq premières minutes de la frise de `DIRECTION.md`, complètes et finies : titre, marche
dans le noir, choix du premier Lumi, apprivoisement, un personnage marquant, une porte de couleur, le duel contre la rivale, le
premier fanal rallumé. Musique, sons, animations, menus : tout y est, sur cinq minutes seulement.

- [ ] **J1-A** `dev-coeur` — combat en duo et couleurs (d'après J0-B)
- [ ] **J1-B** `dev-coeur` — apprivoisement ; quêtes, objectif courant, sauvegarde automatique
- [ ] **J1-C** `concepteur-niveaux` — deux cartes en texte avec leurs fiches, une porte de couleur, un fanal ; preuve que rien ne se contourne
- [ ] **J1-D** `scenariste` — dialogues définitifs de la tranche, trois personnages
- [ ] **J1-E** `dev-interface` — écran de combat, menus Équipe, Sac, Quête
- [ ] **J1-F** `dev-monde` — personnages et créatures visibles, portes de couleur, fanal qui recolore la carte
- [ ] **J1-G** `animateur` — coups, apprivoisement, rallumage, transitions ; chaque action a son retour
- [ ] **J1-H** `artiste-pixel` — six créatures originales (face, dos, deux images d'animation), portraits des trois personnages
- [ ] **J1-I** `audio` — musiques retenues par le propriétaire, couche ajoutée au rallumage, sons de chaque action
- [ ] **J1-J** `testeur` — robot qui joue la tranche, frise du rythme, planche en taille de téléphone
- [ ] **J1-K** `equilibreur` — durée des combats et difficulté de la tranche au simulateur
- [ ] **J1-L** `joueur-critique` — grille complète ; ses cinq défauts deviennent des lots, puis second passage
- [ ] **J1-M** `livreur` — préproduction, notification au propriétaire

Ordre : A, B, C, D, H en première vague ; E, F, G, I en deuxième ; J, K ensuite ; L, les corrections, puis M.

**Décision du propriétaire après son test** : on continue ; on corrige (ses mots deviennent des lots) ; ou la direction ne lui plaît
pas, et on revient à `DIRECTION.md` avec ses mots avant de produire quoi que ce soit d'autre.

## Jalon 2 — Le premier chapitre (30 à 45 minutes de jeu)

Le village (soin, boutique, tableau des missions, coffre accessible partout), la première zone complète en trois ou quatre cartes,
12 à 15 créatures en familles d'évolution, les raretés et les prismatiques, cinq dresseurs, trois énigmes d'une même famille en
escalade, le gardien de la zone, le journal de quêtes, une sauvegarde exportable. Les opérations répétées deviennent des
compétences : nouvelle créature, nouvelle carte, nouveau personnage, livraison.

## Jalon 3 — Les chapitres suivants, par gabarit

Deux zones de plus, chacune à partir d'une fiche de zone, d'un dossier de données et de cartes en texte ; missions annexes ;
modes difficiles ; chasse ciblée d'une prismatique ; objectifs du jour sans punition.

## Jalon 4 — Entre amis

Sauvegarde en ligne, classement, duels en différé contre l'équipe d'un ami, formulaire « propose ta créature » traité par les agents.
Demande des comptes et des accords du propriétaire : à préparer avec lui.

## Jalon 5 — Finitions

Crédits complets à l'écran, performance sur téléphone modeste, accessibilité (taille du texte, daltonisme : un jeu de couleurs doit
aussi se lire par des formes), application Android si elle a encore un intérêt.

## Idées en attente (non planifiées)

Plongée et nage (demande du 2026-12-05), échanges entre joueurs, événements de saison, tournois.
