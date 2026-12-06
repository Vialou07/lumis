# Fiche 2 — Le combat : tour par tour, une décision par tour

Cible : 30 à 45 s (grille ligne 4 : combat sauvage de 45 s au plus), 5 à 9 tours. Constantes de temps (à corriger par le test humain) :
choix 2 s, animation joueur 1,1 s, animation adverse 1,1 s : 4,2 s par tour a vitesse normale ; entrée et sortie 4 s ; vitesse x2 réglable.

## 1. Le tour

Le joueur agit **d'abord**, puis l'adversaire exécute ce qu'il avait **annoncé**. Un tour = un seul choix parmi :

| Geste | Effet | Quand c'est le bon choix |
|---|---|---|
| Frapper (1 des 3 attaques du meneur) | dégâts ; une attaque *lourde* ne peut pas être rejouée au tour suivant | l'adversaire est faible à la couleur finale affichée |
| Permuter (meneur <-> soutien, ou soutien <-> banc) | le nouvel arrangement frappe **x1,25** au prochain coup ; l'attaque annoncée tombe sur le nouveau meneur | l'attaque annoncée est de la couleur qui bat le meneur |
| Voile | dégâts reçus ce tour x0,5 et le meneur regagne 10 % de ses PV max | la charge est inévitable et on n'a pas de permutation utile |

L'adversaire suit un **cycle de trois tours**, toujours visible dans un bandeau : **léger** (coup vif), **prépare** (rien ne tombe, un halo
grossit et la couleur et la cible de la charge sont affichées), **lourd** (la charge tombe). Un coup du joueur qui, pendant le tour
« prépare », fait au moins 25 % des PV max adverses **interrompt** la charge : l'adversaire perd le tour suivant et le cycle repart.
Les adversaires de chefs ont aussi un soutien, qui teinte leurs coups (la couleur annoncée est la couleur finale). Une charge peut
viser « les deux » : x0,6 sur chacun. Choix de l'attaque adverse : sauvage, la mieux colorée pour son cycle une fois sur trois, sinon
au hasard dans sa liste ; rivale et chefs, toujours la mieux colorée.
Un meneur à 0 PV : le soutien prend la tête, un Lumi du banc devient soutien. Tous à 0 : retour au dernier fanal, soins complets,
rien perdu (pas de corvée ; le mode « créature tombée = perdue » viendra plus tard).

- Décision a chaque tour : tenter le coup qui interrompt, éviter la charge en permutant, ou voiler. Trois choix qui ont chacun un moment.
- Appris : les trois premiers combats sont écrits pour chacun : combat 1 (le halo grossit, un coup fort l'interrompt ; un bandeau le
  dit une fois), combat 2 (permuter la sauve), combat 3 (la rivale teinte son coup).
- Mesure : `tours_par_combat` (cible : moyenne 6 a 8, 90 % entre 4 et 11 pour un sauvage de niveau égal), `duree_estimee_s`
  (<= 45 pour 95 % des combats sauvages), `part_tours_a_choix_reel` (>= 60 % des tours ou au moins deux gestes diffèrent de plus de
  20 % de dégâts nets : sinon le combat « se joue seul »), `taux_interruption` (25 a 50 %), `part_permutations_utiles`.

## 2. Combat déroulé (niveau 10 partout ; valeurs recalculées par le script du lot)

Équipe : meneur **Gouttelin** (bleu, 42 PV), soutien **Pousselin** (vert, don sève), banc **Cendrelet** (rouge, don ardeur).
Adversaire : **Brasilan** sauvage (rouge, 52 PV, étincelle 40 / brasier 75). Seuil d'interruption : 13 PV.

| Tour | Annoncé | Le joueur voit | Choix | Résultat |
|---|---|---|---|---|
| 1 | Étincelle (rouge) sur le meneur | Vague bleue + soutien vert = **cyan**, neutre, 6 dégâts | **Permuter le soutien : Cendrelet** (le bouton Vague passerait à magenta, solide) | aucun dégât ; Brasilan frappe : bleu résiste, 5 -> Gouttelin 37/42 |
| 2 | **Prépare Brasier** (rouge, 75) | Vague = magenta, solide, **13 avec élan = seuil exact** | Frapper : Vague | Brasilan 52 -> 39, **interrompu** ; il perd son tour |
| 3 | (étourdi) | idem, 10 | Frapper : Vague | Brasilan 29 |
| 4 | Étincelle | idem | Frapper : Vague | Brasilan 19 ; Gouttelin 32/42 |
| 5 | Prépare Brasier | 10 insuffisant pour interrompre ; Gouttelin prendrait 9 (rouge contre bleu, x0,67) | Frapper : Vague (risque accepté, le meneur résiste à la braise) | Brasilan 9 |
| 6 | (la charge n'est pas partie) | Vague 10 | Frapper : Vague | Brasilan 0. Victoire en 6 tours, ~29 s, meneur à 32/42 |

Le même combat avec le mauvais soutien (Pousselin gardé) : 6 dégâts par coup, 9 coups pour le vaincre ; avec Pousselin comme meneur : la braise bat
la sève (x1,5), la charge fait 19 : le choix de l'équipe a décidé du combat avant la première touche.

## 3. Ce que le simulateur a déjà dit (script jetable, 48 duels de stade 1 à niveau égal, joueur qui lit la roue)

Moyenne 7,3 tours (4 a 16), victoires 100 %, PV restants 75 %. Verdict : durée dans la cible ; **trop facile** pour un joueur qui lit
-- normal pour des sauvages, à resserrer sur la rivale et les chefs (niveau +2, charge sur les deux). Le simulateur réel doit rejouer
cette mesure avec un joueur « au hasard » (cible : 45 à 65 % de victoires) et un joueur « qui lit » (90 % ou plus) : l'écart entre les
deux mesure ce que vaut la lecture.
