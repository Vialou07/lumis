# Fiche 3 — Apprivoiser, familles, raretés, prismatiques

Données : `contenu/especes/especes.json` (12 espèces, 4 familles). Champs ajoutés aux schémas provisoires : voir fin de fiche.

## 1. Approcher une créature visible

Une créature sauvage est sur la carte, son halo montre sa couleur. En l'approchant (au toucher), deux boutons : **Défier** (combat de la
fiche 2 ; la créature **fuit** une fois vaincue ; récompense : expérience et éclats) ou **Apprivoiser**. Mettre à terre ne capture
jamais : la défaite fait fuir (pilier B). Une créature qui fuit revient sur la carte après 20 s ; rien n'est perdu.

## 2. L'apprivoisement, geste par geste (10 à 15 s, 3 pulsations)

1. Le meneur s'accroupit, la créature et lui s'éclairent : une **jauge de confiance** de 3 points apparaît au-dessus d'elle (1 point si
   l'espèce est déjà dans le journal ; 4 points et une erreur permise pour une rare ou plus).
2. La créature **pulse** : son halo grossit puis se contracte, 2,5 s par pulsation, accompagné d'un son de sa couleur.
3. Pendant la pulsation, le joueur fait **un** des trois gestes (boutons en bas, symboles de couleur) :
   - **Veiller** : ne rien toucher, pouce levé (laisser la créature venir) ;
   - **Renvoyer** : toucher la couleur de la créature (on lui rend sa lumière) ;
   - **Offrir** : toucher une couleur *autre*, la sienne étant déjà là (on lui donne ce qui lui manque).
4. Chaque créature a une **humeur** fixe pour son espèce, lisible à son comportement :

| Humeur | Ce qu'on voit | Le bon geste |
|---|---|---|
| Timide | reste au bord de l'écran, de dos, halo faible et lent | **Veiller** |
| Joueuse | bondit de gauche à droite, son halo clignote | **Renvoyer** sa couleur |
| Fière | plantée au centre, halo fixe, **une petite étincelle d'une autre couleur tourne autour d'elle** | **Offrir** la couleur de l'étincelle |

5. Bon geste : +1 confiance, la créature se rapproche d'un pas, un petit son monte d'un degré. Mauvais geste : elle recule, le halo
   se ternit ; **deux erreurs**, elle fuit (réessayer est immédiat dès son retour, 20 s). Confiance pleine : elle se dissout en lumière
   dans l'équipe (banc si l'équipe est complète) ; son nom entre au journal avec son humeur notée.
6. Une espèce au journal : la jauge n'a qu'un point, l'humeur est écrite dans la bulle, le geste est surligné. Compte : environ 5 s.

- Décision : lire un comportement (3 humeurs seulement) et le traduire en geste, sans combattre ; choisir de défier ou d'apprivoiser.
- Appris : le tout premier apprivoisement (1:30) est une joueuse : un seul geste évident, le bouton Renvoyer pulse. L'humeur suivante
  (timide) apparaît à la deuxième créature : le bouton surligné est retiré, on a vu une joueuse, on devine que la timide veut autre chose.
  Aucune fiche à apprendre : trois comportements, trois gestes, tous visibles à l'écran.
- Mesure : `taux_reussite_premiere_tentative` par humeur (cible 55 a 75 % pour un robot qui lit les indices, 33 % au hasard, 100 % pour
  l'espèce connue) ; `duree_apprivoisement_s` (<= 20 en première fois, <= 6 en espèce connue) ; `part_fuites` ; chaque humeur
  couvre exactement 4 des 12 espèces (test de contenu) ; aucune espèce n'a deux indices contradictoires.

## 3. Familles, évolutions

4 familles de 3 stades : **braise** (Cendrelet > Brasilan > Solfurie), **sève** (Pousselin > Ramuron > Mousselune), **onde** (Gouttelin >
Marelle > Abyssole), **prisme** (Scintille > Lustrelle > Prismalis). Premier stade en évolution au **niveau 12** ; deuxième vers
troisième : **niveau 20 (24 pour le prisme) et 6 combats menés avec un soutien dont la couleur complète la sienne**. La nouvelle couleur est
*le mélange* : braise rouge + soutien vert = jaune (Solfurie) ; sève vert + bleu = cyan ; onde bleu + rouge = magenta ; prisme jaune + bleu = blanc.
- Décision : choisir le soutien pour faire évoluer ce qu'on aime (l'équipe se pense sur plusieurs combats).
- Appris : la fiche du journal montre la flèche d'évolution avec la couleur du soutien ; c'est le même mélange que dans le combat.
- Mesure : `combats_jusqu_a_evolution` (cible 6 à 10 combats après le niveau requis) ; aucune évolution n'est impossible avec les
  Lumis d'un chapitre (test de contenu : le soutien requis existe avant le niveau requis).

## 4. Raretés et prismatiques

Poids d'apparition : commun 70, peu commun 24, rare 5, mythique 1 (les troisièmes stades rares ne se rencontrent qu'à partir du chapitre 3 ;
Prismalis, mythique, n'apparaît que dans un lieu précis, sa fiche d'apparition appartient au concepteur de niveaux). Rare : 4 points de
confiance, une erreur. Les stades plus élevés sont plus forts (stats de la fiche) ; pas de niveau a moudre : plafond de niveau par chapitre
(`8 + 6 x (chapitre - 1)`) et expérience doublée en dessous du plafond.
**Prismatique** : 1 chance sur 500 par apparition ; même espèce, autre palette, et son halo éclaire une zone 1,5 fois plus grande sur la carte
(utile à la lumière, jamais plus fort en combat). **Chasse ciblée** : le joueur désigne une espèce du journal ; son poids d'apparition est x3
dans sa zone ; chaque apprivoisement de cette espèce ajoute +1/1000 à la chance prismatique, jusqu'à 1/100 (la chasse récompense la
persévérance sans corvée infinie).
- Mesure : `frequence_apparition` (conforme à 70/24/5/1, test statistique sur 10 000 tirages) ; `apparitions_jusqu_au_prismatique`
  (médiane 350 sans chasse ; 40 à 80 apprivoisements avec chasse) ; `part_equipes_distinctes` (combien d'équipes de 3 gagnantes : plus
  il y en a, mieux c'est ; aucune espèce n'apparaît dans plus de 40 % des équipes gagnantes ni dans moins de 5 %).

## 5. Écarts avec les schémas provisoires (`contenu/_schemas`)

Respectés tels quels : `types` (id, nom, fort_contre, faible_contre), `attaques` (id, nom, type, puissance), `especes` (id, nom, type, attaques[], stats{}).
Champs ajoutés sans casser les schémas (ils n'ont pas `additionalProperties:false`) :
types : `composantes[]`, `position` (0 a 5 sur la roue, null pour blanc), `symbole` ; attaques : `tempo` (vif, standard, lourd) ;
especes : `famille`, `stade`, `rarete`, `humeur`, `etincelle` (couleur, pour les fières), `don`, `evolution{vers, niveau, soutien?, combats?}`, `silhouette`.
`stats` = {pv, force, tenue} au niveau 10. Le type `blanc` n'est ni fort ni faible contre rien (listes vides) ; la règle x1 est dans le cœur.
Pour l'outilleur : le schéma des espèces gagnerait `required: [famille, stade, rarete, humeur, don]` et des `enum` (humeur, rarete, tempo).
