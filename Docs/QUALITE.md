# Qualité — comment on sait que c'est bon avant que le propriétaire ne teste

Leçon de la première version : « 0 échec » aux tests n'a rien dit de l'ennui. Ici, la qualité a deux moitiés, et il faut les deux :
**ça marche** (tests) et **ça amuse** (grille du propriétaire). Un lot n'est fini que si les deux sont vérifiés.

## 1. Les étages de vérification, du plus rapide au plus lent

On ne lance que l'étage que la modification touche ; on ne monte que si l'étage du dessous passe.

| Étage | Commande | Ce que c'est | Durée visée | Ce qu'il attrape |
|---|---|---|---|---|
| 0. Données | `npm run verif` | validation de tous les fichiers de contenu contre leurs schémas, références croisées | 2 s | identifiant inconnu, quête sans cible, dialogue orphelin, personnage sans apparence propre, morceau de musique manquant |
| 0b. Cartes | `npm run cartes` | compile les cartes texte et calcule ce qui est atteignable à chaque étape de la quête | 5 s | porte contournable, zone atteignable trop tôt, cul-de-sac, objet inaccessible |
| 1. Simulation | `npm run sim` | joue des milliers de combats et de parcours avec le vrai code du jeu, sans affichage | 10 s | combats trop longs, mur de difficulté, créature inutile, capture trop dure |
| 2. Logique | `npm test` | tests unitaires du cœur du jeu + un robot qui joue toute la quête sans affichage | 20 s | régression de règle, quête bloquée, sauvegarde cassée |
| 2b. Rythme | `npm run rythme` | le robot produit la frise du temps de jeu estimé pour un humain | 5 s | plus de 90 s sans nouveauté, marche trop longue, texte trop long, silence |
| 3. Visuel | `npm run visuel` | captures en taille de téléphone des écrans clés, assemblées en une planche | 1 à 2 min | écran cassé, texte coupé, bouton hors d'atteinte du pouce |
| 4. Critique | agent `joueur-critique` | lit la planche, la frise et le journal du robot, note contre la grille ci-dessous | 1 agent | l'ennui, l'incohérence, l'absence de personnalité |
| 5. Téléphone | lien de préproduction | le propriétaire joue 5 à 10 minutes | à chaque jalon | tout le reste |

Règles :
- `npm run auto` choisit les étages d'après les fichiers modifiés (contenu : 0 à 2b ; code du cœur : 0 à 2 ; affichage : + 3).
- Aucun agent n'attend un test de plus de 3 minutes : arrière-plan, rapport d'une page.
- Le robot et le simulateur utilisent **le même code** que le jeu (le cœur est en modules purs, sans affichage). Jamais de formule recopiée.
- Le « temps estimé pour un humain » se calcule avec des constantes écrites une fois (vitesse de marche, vitesse de lecture
  de 15 caractères par seconde, durée d'un tour de combat, durée des animations). Le propriétaire corrige ces constantes par ses tests.

## 2. La grille du propriétaire

Tirée de `CRITIQUE_2026-12-06.md`. Chaque ligne a une mesure automatique quand c'est possible, sinon c'est le joueur critique qui juge.
Un jalon ne part pas chez le propriétaire avec une ligne en échec.

| # | Critère | Mesure automatique | Jugement du joueur critique |
|---|---|---|---|
| 1 | Personnages distincts | étage 0 : pas deux personnages nommés avec la même apparence ; chacun a portrait, tic de langage, désir | reconnaît-on chacun sans lire son nom ? le rôle (soin, boutique, mission) se voit-il de loin ? |
| 2 | Décor cohérent | étage 0b : chaque carte a sa fiche ; chaque élément de décor appartient à un ensemble nommé | comprend-on où l'on est et par où aller en regardant l'écran ? |
| 3 | Musique | étage 2b : musique dans les 2 s après le premier toucher ; jamais plus de 3 s de silence hors moments voulus ; un morceau par situation | la musique donne-t-elle envie d'avancer ? |
| 4 | Rythme | étage 2b : première action en moins de 10 s ; premier combat avant 2 min ; une nouveauté toutes les 60 à 90 s pendant 10 min ; combat sauvage de 45 s au plus ; marche de 15 s au plus entre deux points d'intérêt | à quel moment a-t-on regardé ailleurs ? |
| 5 | Énigmes | étage 0b : solution non contournable, prouvée ; chaque énigme déclare son idée, où on l'apprend, où on la détourne | a-t-on eu un déclic ? la récompense vaut-elle l'effort ? |
| 6 | Menus | étage 3 : bouton de menu visible sur tout écran de jeu, dans la zone du pouce | trouve-t-on l'équipe, le sac, la quête en un toucher ? |
| 7 | Histoire | étage 0 : chaque scène déclare la question qu'elle pose ou qu'elle résout | veut-on connaître la suite ? |
| 8 | Animations et retours | étage 0 : chaque action du joueur référence une animation et un son | quelque chose est-il resté figé ou muet ? |
| 9 | Originalité | — | cite trois choses qu'on ne voit que dans ce jeu, vues dans les 5 premières minutes |
| 10 | Guidage | étage 0b : à chaque étape de la quête, l'ensemble atteignable est celui prévu ; étage 3 : objectif affiché | sait-on toujours quoi faire ensuite ? |
| 11 | Ennui | étage 2b : aucune séquence de plus de 20 s sans décision ni découverte | continuerait-on à jouer ? pourquoi ? |

## 3. Le joueur critique

C'est un agent à part, qui n'a écrit ni le code ni le contenu, et qui reçoit pour consigne d'être exigeant et bref.
Il reçoit : la planche de captures, la frise du rythme, le journal du robot, les textes des scènes jouées. Il rend :
la grille notée (réussi, limite, échec, avec une ligne de preuve), les 5 défauts les plus graves classés, et une phrase :
« le propriétaire dirait… ». Il ne propose pas de solution : c'est le rôle des concepteurs.
On ne lui donne jamais les intentions des auteurs : il juge ce qu'un joueur verrait.

## 4. « Fini » veut dire

1. Étages 0 à 2b verts, et étage 3 si l'affichage a changé.
2. La grille n'a aucun échec sur les lignes que le lot touche.
3. `Docs/REPRISE.md` dit ce qui a changé et ce qui reste, la case du `PLAN.md` est cochée, un commit est fait.
4. Ce qui n'a été vérifié que par robot et jamais vu ou entendu par un humain est écrit noir sur blanc dans le message au propriétaire.

## 5. Les retours du propriétaire

Chaque test du propriétaire est recopié mot pour mot dans `Docs/retours/AAAA-MM-JJ.md`, puis transformé en lignes du `PLAN.md`.
Quand son avis contredit la grille (il s'ennuie alors que tout est vert), on corrige la grille et les constantes de rythme : c'est lui la mesure.
