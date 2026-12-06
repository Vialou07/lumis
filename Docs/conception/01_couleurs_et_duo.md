# Fiche 1 — Les six couleurs, le mélange, le duo (lot J0-B)

Format de chaque règle : **Décision** (ce que choisit le joueur) / **Appris** (comment, en jouant) / **Mesure** (au simulateur).
Données : `contenu/types/couleurs.json`, `contenu/attaques/attaques.json`. Constantes à regrouper dans un seul fichier du cœur (`REGLES`).

## 1. Le schéma unique (celui qu'on affiche en combat)

Une roue à six couleurs, dans l'ordre de l'arc-en-ciel de la lumière :

```
          ROUGE (flamme)
   MAGENTA        JAUNE
   (croissant)    (étoile)
   BLEU           VERT
   (vague)        (feuille)
          CYAN (goutte)
```
Sens horaire : rouge, jaune, vert, cyan, bleu, magenta, puis retour au rouge.

**Règle unique** : une couleur éclaire (x1,5) les **deux voisines suivantes** dans le sens horaire, et s'éteint (x0,67) face aux
**deux précédentes**. Même couleur ou couleur opposée : x1. Sur six couleurs : 2 cases fortes, 2 faibles, 2 neutres.
Aide à la mémoire : les primaires forment le triangle rouge > vert > bleu > rouge (la braise brûle la sève, la sève boit l'onde,
l'onde éteint la braise). Les secondaires suivent la même rotation. Le blanc est neutre dans les deux sens (x1).

- Décision : choisir qui mener face à ce que l'adversaire montre ; l'adversaire est toujours de couleur visible (halo + symbole).
- Appris : le premier combat (rouge contre vert, tutoriel) montre « SOLIDE ! x1,5 » et la flèche qui relie les deux couleurs sur
  la roue ; la roue est toujours à un toucher, et toucher une couleur éclaire ses deux cibles. Aucun tableau à retenir : la roue se relit.
- Mesure : `matrice_efficacite` (6x6 exacte : 12 cases x1,5 ; 12 cases x0,67 ; 12 neutres) ; aucune couleur ne bat plus de 2 ni
  n'est battue par plus de 2 (test de structure). Chaque couleur a un symbole distinct (daltonisme) : vérifié par `npm run verif`.

## 2. Le mélange : le soutien teinte le coup

Les couleurs sont des lumières qui s'additionnent. Composantes : rouge {R} ; vert {V} ; bleu {B} ; jaune {R,V} ; cyan {V,B} ;
magenta {R,B} ; blanc {R,V,B}.

**Couleur du coup** = les composantes de l'attaque, plus celles du soutien, **sauf** si le soutien est déjà contenu dans
l'attaque (alors le coup garde sa couleur). Trois composantes ensemble donnent blanc (neutre : sûr mais jamais fort).
Exemples : attaque bleue + soutien rouge = magenta ; attaque jaune + soutien vert = jaune ; attaque jaune + soutien bleu = blanc.

Le bouton de chaque attaque affiche **la couleur finale et son efficacité sur la cible** (« magenta, SOLIDE ») avant qu'on touche :
on n'a pas à calculer le mélange, on voit le résultat ; le calcul s'apprend en regardant les boutons changer quand on change de soutien.

- Décision : avec 3 Lumis, un même meneur donne 2 ou 3 couleurs de coup selon le soutien ; la composition de l'équipe est le sujet.
- Appris : au premier duel contre la rivale (4:00 des dix minutes) les boutons changent de couleur au moment où l'on permute le soutien.
- Mesure : `couleurs_distinctes_par_meneur` (moyenne >= 2 sur les équipes de 3) ; `part_coups_super_efficaces`
  (cible 35 à 50 % des coups d'une équipe qui lit l'adversaire, 33 % pour une équipe au hasard : sinon la lecture ne paie pas) ;
  `part_blanc` (< 10 % des coups : sinon le blanc est un refuge).

## 3. Le duo : meneur et soutien

Équipe de 4 au plus : un **meneur** (agit), un **soutien** (teinte, et donne son *don* de famille), deux au **banc**.

| Don (soutien) | Famille | Effet |
|---|---|---|
| ardeur | braise | +15 % de dégâts du meneur |
| sève | sève | rend 8 % des PV max du meneur à chaque tour |
| flot | onde | -20 % de dégâts subis par le meneur |
| veille | prisme | l'interruption d'une charge adverse passe de 25 % à 15 % des PV max ; les coups faibles comptent x1 |

Le don se devine par la famille (braise = ardeur, sève = soin, onde = flot, prisme = voir clair) et l'icône du soutien.
- Décision : le même Lumi est meneur dans une équipe et soutien dans une autre ; on le met là où son don et sa couleur servent.
- Mesure : `taux_victoire_par_don` à niveau égal ; aucun don ne dépasse +/- 5 points de la moyenne (équilibreur). `usage_soutien`
  (part des combats où le soutien a été changé au moins une fois, cible 25 à 60 %).

## 4. Dégâts (formule unique, partagée jeu / robot / simulateur)

`degats = arrondi( puissance x force_att / tenue_def x BASE x mult_couleur x 1,2 si le coup a la couleur du meneur x don x elan )`
`BASE_JOUEUR = 0,09` ; `BASE_ADVERSE = 0,125` (l'adversaire mord un peu plus pour compenser que le joueur choisit).
Pas de hasard : mêmes entrées, mêmes dégâts (le joueur doit pouvoir lire). Stats au niveau n : `base x (0,6 + 0,04 x n)` (les stats
des fichiers sont celles du niveau 10). Pas de précision, pas de coup critique : le seul aléa du jeu est le choix de l'adversaire.
- Mesure : `ecart_dmg_formule` (le simulateur et l'écran affichent le même chiffre : test d'égalité sur 1000 cas).
