# Inspirations pour Lumis (jeu mobile 2D de créatures)

Méthode et limites. Recherche web faite le 06/12/2026. Chaque affirmation sourcée porte son adresse. Mention « avis, non sourcé » = connaissance générale ou jugement de l'auteur, à valider. Beaucoup de pages de conférences (GDC Vault, vidéos) n'ont pas pu être lues en entier : quand je ne cite que le titre de la conférence, je le dis. Aucun chiffre de rythme fiable n'a été trouvé dans les sources lues ; les ordres de grandeur donnés sont marqués comme avis.

---

## 1. Quatorze jeux de référence

Format : Boucle / Accroche des 10 premières minutes / Mécanique à retenir / À ne PAS reproduire.

### 1A. Jeux de créatures qui ont innové

| Jeu | Boucle | Accroche (10 min) | Mécanique à retenir | À éviter |
|---|---|---|---|---|
| Cassette Beasts | Explorer, recruter des monstres, les fusionner pour des combats tactiques | Monde vue de dessus, ton moins enfantin, premier combat vite (avis, non sourcé) | Fusion de deux créatures en une forme, utilisée comme « super coup » en plein combat ; l'équipe a testé des fusions déséquilibrées et les a trouvées amusantes, d'où le pari (https://gamedeveloper.com/design/cassette-beasts-is-a-fun-rpg-that-turns-monster-into-mixtapes ; https://www.nintendolife.com/features/cassette-beasts-dev-on-doing-what-pokemon-doesnt-in-a-zelda-inspired-overworld) | Chaque monstre est dessiné deux fois à cause de la fusion (https://wireframe.raspberrypi.com/articles/creature-collecting-gets-an-analogue-upgrade-in-cassette-beasts) : coût énorme. Un critique juge les systèmes trop complexes pour un public casual (digitaltrends, via recherche ; page non lue). Chez nous : fusion par règles de couleur, pas par dessins uniques |
| Temtem | Version en ligne d'un jeu de créatures, avec faiblesses du modèle classique corrigées | Monde partagé avec d'autres joueurs | Réduire la complexité plutôt que l'empiler : la critique y voit sa force (https://techradar.com/features/temtem-does-what-pokemon-should-have-done-years-ago) | Étiqueté « clone » au lancement (https://kotaku.com/pokemon-mmo-temtem-games-like-nintendo-crema-pc-switch-1849657570) : sans identité forte, on est comparé. Pas de serveur massif pour nous |
| Pokémon GO | Marcher, capturer au lancer, faire évoluer, défier | Capture immédiate dès la première minute, sans combat préalable | La capture est un geste d'adresse (lancer) et non une usure de points de vie ; boucle de collection : collecter, monter, faire évoluer, collecter (https://blog.prototypr.io/deconstructing-pokemon-gos-fun-1a20dd459aa8) | Dépendance à la géolocalisation ; un critique relève que le choix du premier combattant décide l'issue des duels, ce qui retire de la compétence (dexerto, via recherche ; page non lue) |
| Pokémon Sleep | Dormir, récolter des créatures le matin, tâches très courtes | Ouvrir l'application prend quelques secondes (avis, non sourcé) | Récompense qui s'accumule hors-ligne et se récolte en une ouverture : zéro corvée (avis, non sourcé ; aucune analyse trouvée) | Rendez-vous quotidien contraignant ; ne pas copier le thème du sommeil |
| Monster Sanctuary | Métroidvania où chaque monstre a une capacité de déplacement (voler, nager) | Premier monstre d'équipe qui sert aussi de clé d'exploration (avis, non sourcé ; aucune analyse trouvée) | Créature = clé : sa capacité ouvre des passages, donc la collection a une utilité d'exploration | Beaucoup de retours en arrière en métroidvania (avis) |
| Pokémon Donjon Mystère (série) | Donjons générés, créature jouée directement, tour par tour | Aucune source lue | Créature contrôlée directement, donc personnalité visible (avis, non sourcé) | Ne pas reproduire la perte de progression à la défaite sans filet |
| Palworld | Capturer, mettre au travail dans une base, combattre | Aucune source lue | Créatures qui travaillent hors-écran pendant que le joueur joue : l'élevage devient productif (avis, non sourcé) | Ton et univers ; système lourd pour mobile |

### 1B. Jeux mobiles ou indépendants réputés pour la prise en main et le rythme

| Jeu | Boucle | Accroche (10 min) | Mécanique à retenir | À éviter |
|---|---|---|---|---|
| Super Mario Bros, niveau 1-1 | Courir, sauter, éviter | Les bases s'apprennent sans texte ; 1-1 a été conçu après les autres niveaux pour savoir quoi enseigner ; le premier ennemi a été remplacé car la mécanique de carapace était trop complexe pour une première rencontre (https://www.toy-people.com/en/?p=103730 ; https://en.wikipedia.org/wiki/World_1-1) | Enseigner par le décor : un obstacle dont la seule solution est le geste à apprendre | Ne pas supposer que nos textes seront lus |
| Zelda (dont Link's Awakening) | Explorer, obtenir un objet-clé, résoudre un donjon, boss | Objet vite en main, donjons qui montrent la salle avant de la rendre accessible | « Boîte à puzzle » : un donjon sans état global qui change, avec une salle centrale visitée plusieurs fois (« hub and spoke ») (https://www.zeldadungeon.net/check-out-this-video-exploring-the-zelda-series-puzzle-box-dungeons/ ; https://diplograph.net/notes/games/puzzle-design/zelda-puzzle-box-dungeons) | Donjons trop longs pour 5 minutes (avis) |
| Hollow Knight | Explorer, gagner une capacité, rouvrir d'anciens passages | Le terrain lui-même fait office de verrou ; la capacité est la clé (https://ludonauta.itch.io/platformer-essentials/devlog/1084669/the-hidden-genius-behind-hollow-knights-terrain-design) | Verrou visible avant la clé : on voit ce qu'on ne peut pas encore faire | Un essai critique la difficulté de savoir si une zone est verrouillée, d'où la nécessité de signaler (https://idiomdrottning.org/against-metroidvania) |
| Vampire Survivors | Survivre avec armes automatiques, ramasser, améliorer | Chaque partie a un chrono de 30 minutes intégré, selon un guide (https://www.twoaveragegamers.com/best-roguelikes-short-sessions/) | Peu de commandes (déplacer) et beaucoup de retour visuel ; la progression vient de l'accumulation | Parties de 30 minutes : trop longues pour notre cible |
| Slay the Spire | Parcours de combats par cartes, choix d'améliorations | Parties de 35 à 60 minutes selon des listes de joueurs (https://www.twoaveragegamers.com/best-roguelikes-short-sessions/) ; un article souligne qu'on peut s'arrêter à tout moment, ce qui facilite l'interruption | Chaque tour est une vraie décision ; carte de parcours avec choix de risque | Durée d'une partie |
| Braid et The Witness | Puzzles, mécanique introduite d'emblée | Ils présentent tous les éléments dès le début et enseignent vite par des puzzles d'introduction (https://amara.org/subtitles/LaGKzzSXnuQl/en-gb/1/download/How%20Jonathan%20Blow%20Designs%20a%20Puzzle%20%20Game%20Makers%20Toolkit.en-gb.txt) | Une idée par puzzle, découverte par le joueur | Absence totale de texte : trop sec pour notre public (avis) |
| Stardew Valley | Cultiver, rencontrer les villageois, cycle jour/nuit | Journée courte et objectifs clairs (avis, non sourcé) | Habitants archétypaux (le grincheux, etc.) dont la spécificité se dévoile avec le temps (https://plum-emu-79b9.squarespace.com/blog/what-writers-can-learn-from-stardew-valley) | Longueur de la boucle ; économie de temps contraignante |
| Duolingo (non-jeu mais référence de série quotidienne) | Mini-leçons quotidiennes | Première leçon en moins de deux minutes (avis) | Série séparée de l'objectif du jour : +3,3 % de rétention à 14 jours (https://blog.duolingo.com/improving-the-streak) ; protections contre la perte de série (https://uxdesign.cc/3-reframing-streaks-on-duolingo-5-ideas-for-a-more-healthy-and-flexible-approach-to-language-8fd89545771e) | Culpabilisation ; mascotte qui harcèle |

Note : aucun des jeux mobiles « calmes » (Alto's Odyssey, Neko Atsume, Dorfromantik) n'a donné de source exploitable ; je ne les ai pas fichés. Je ne prétends pas non plus que la liste de 14 est entièrement sourcée : les cases « avis, non sourcé » sont à valider en jouant.

---

## 2. Pourquoi les jeux de créatures ennuient

Constats sourcés (critique de Pokémon, qui sert d'exemple de la formule classique) :

| Cause | Source | Remède éprouvé ou proposé |
|---|---|---|
| IA adverse prévisible dans ses options et ses choix, donc combats de routine | https://www.destructoid.com/pokemons-single-player-battles-are-aging-poorly/ | Adversaires avec un rôle visible et un contre-jeu lisible (https://gamedeveloper.com/design/fixing-pokemon propose une IA qui reconnaît le rôle de l'adversaire ; contenu complet non lu) |
| Peu d'agence : le joueur ne fait que « lancer les dés » | https://www.destructoid.com/pokemons-single-player-battles-are-aging-poorly/ | Donner au joueur un choix par tour qui change réellement l'issue |
| Tour par tour à pas lent, sans accélération | recherche (thegamer, page non lue) | Option d'accélération, animations courtes (avis) |
| Grind pour monter de niveau | Destructoid, même article, qui préfère un grind plus stimulant | Combats courts et variés plutôt que répétés ; progression par découverte |
| Boucle de composante « compulsive » sans profondeur | https://www.gamedeveloper.com/design/compulsion-loop-is-withdrawal-driven : la boucle sonne creux sans profondeur de jeu | Ajouter une décision par cycle |

Remèdes appliqués par des jeux réels : Temtem simplifie (https://techradar.com/features/temtem-does-what-pokemon-should-have-done-years-ago) ; Cassette Beasts change l'axe du jeu (fusion) et vise un public plus âgé (https://www.creativebloq.com/features/cassette-beasts-2002-is-pokemon-in-a-zone-6-suburb-with-no-paddington-and-not-a-wizard-in-sight).

Monde vide (avis, non sourcé) : l'ennui vient du trajet sans événement ; remède = chaque écran contient un événement, une créature visible, un verrou ou une promesse.

Chiffres de rythme. Aucun chiffre vérifié trouvé pour la durée d'un combat, la fréquence des nouveautés ou la longueur d'un tutoriel. Ordres de grandeur proposés, à titre d'AVIS non sourcé, à tester : combat 20 à 60 secondes ; une nouveauté (créature, mécanique, lieu ou personnage) toutes les 2 à 3 minutes ; tutoriel inférieur à 90 secondes avant la première capture. Seuls repères sourcés : Vampire Survivors 30 min par partie, Slay the Spire 35 à 60 min (voir §1B), tous deux trop longs pour notre cible.

---

## 3. Guider sans tenir la main

Principes sourcés :

| Principe | Source |
|---|---|
| Obstacle impossible à franchir sans l'objet requis ; la clé doit donner une capacité utile en plus d'ouvrir | https://gamedeveloper.com/design/breaking-down-the-idea-of-the-locked-door (via recherche) |
| Exigence « souple » : décourage sans interdire, contournable pour un joueur habile ; exigence « dure » : à résoudre comme prévu | https://www.boristhebrave.com/2021/02/27/lock-and-key-dungeons |
| Dessiner à la fois la carte physique et le graphe verrous/clés pour mesurer le retour en arrière | https://www.boristhebrave.com/2021/02/27/lock-and-key-dungeons |
| Un labyrinthe peut sembler riche mais être linéaire si une seule branche compte : vérifier que les impasses offrent un vrai choix | https://www.boristhebrave.com/2021/02/27/lock-and-key-dungeons |
| Un verrou peut confirmer l'apprentissage du joueur (verrou « mot de passe ») | https://www.boristhebrave.com/2021/02/27/lock-and-key-dungeons |
| Empêcher quelqu'un de faire ce qu'il pourrait faire dévoile la main du concepteur et nuit à l'immersion | https://gamedeveloper.com/design/breaking-down-the-idea-of-the-locked-door |
| Signaler clairement les verrous ; verrou ouvert par un défi placé juste à côté | https://idiomdrottning.org/against-metroidvania |
| Statues-guides dans un donjon : conseil donné sur place, pas dans un menu | https://www.zeldadungeon.net/?p=11020 |
| Enseigner un nouveau type de puzzle dans un cadre simple puis le réutiliser | https://www.zeldadungeon.net/?p=10933 |

Application proposée (avis, non sourcé) : un objectif unique affiché en permanence (la lumière à rallumer), une boussole douce vers la prochaine chose utile, et trois verrous visibles avant leur clé. La liberté vient de plusieurs objectifs ouverts à la fois, pas d'un monde sans repère.

---

## 4. Conception d'énigmes

Principes reconnus :

| Principe | Statut |
|---|---|
| Une idée par énigme ; introduire dans un cadre simple puis réutiliser | Sourcé : https://www.zeldadungeon.net/?p=10933 ; https://amara.org/subtitles/LaGKzzSXnuQl/en-gb/1/download/How%20Jonathan%20Blow%20Designs%20a%20Puzzle%20%20Game%20Makers%20Toolkit.en-gb.txt |
| Apprendre, puis tester, puis détourner (variante surprenante) | Formulation courante mais non retrouvée mot pour mot chez Mark Brown ; avis, non sourcé |
| Solution non contournable : l'obstacle ne doit pas être franchissable sans l'élément prévu | Sourcé : https://gamedeveloper.com/design/breaking-down-the-idea-of-the-locked-door |
| Pas d'état global caché : tout ce qui compte est visible dans la salle | Sourcé : https://diplograph.net/notes/games/puzzle-design/zelda-puzzle-box-dungeons |
| Salle centrale revue plusieurs fois, ce qui rend le donjon digeste | Sourcé : https://www.zeldadungeon.net/check-out-this-video-exploring-the-zelda-series-puzzle-box-dungeons/ |
| Récompense : la clé donne une capacité utile | Sourcé : https://gamedeveloper.com/design/breaking-down-the-idea-of-the-locked-door |

Leçon du défaut de la v1 (4 lanternes alignées, porte contournable) : trois fautes directes contre ces principes (aucune idée de départ, aucun test, solution contournable).

Six familles faisables en 2D vue de dessus, au toucher (propositions, avis non sourcé) :

| Famille | Principe | Geste tactile | Variante « détournement » |
|---|---|---|---|
| Miroirs et rayons | Orienter des miroirs pour amener un rayon sur une cible | Faire glisser/tourner | Un rayon coloré qui change à chaque passage |
| Filtres de couleur | Rayon blanc qui traverse des filtres pour obtenir la teinte de la porte | Poser un filtre | Deux rayons qui se mélangent |
| Ombres portées | Déplacer un objet pour que son ombre couvre un interrupteur ou une dalle | Glisser l'objet | Source de lumière mobile |
| Chemin éclairé | Seules les cases éclairées sont solides ; le joueur déplace la lampe | Toucher la case voisine de la lampe | Ombres qui bougent avec la créature |
| Créature-lumière | Une créature de type lumière porte la lueur ; l'amener dans un conduit sombre | Guider par le doigt | Une créature d'ombre qui fuit la lueur |
| Synchronisation | Allumer lanternes dans un ordre ou un rythme montré par un éclat | Toucher en séquence | Rythme plus rapide ; sons associés |

Chaque famille respecte : état visible, une idée, non contournable (mur ou eau empêche le détour).

---

## 5. Personnages mémorables à petit budget

Sources :

- Valve a placé la silhouette en premier pas de création des personnages de Team Fortress 2, avec des poses spécifiques plutôt qu'une posture générique, et des plis de vêtements qui soulignent la silhouette (https://cdn.steamstatic.com/apps/valve/2008/GDC2008_StylizationWithAPurpose_TF2.pdf ; https://www.advances.realtimerendering.com/s2007/Mitchell-IllustrativeRenderingInTF2(Siggraph07%20Course%20Notes).pdf).
- Les habitants de Stardew Valley sont des archétypes, rendus vivants par la spécificité qui se révèle dans la durée (https://plum-emu-79b9.squarespace.com/blog/what-writers-can-learn-from-stardew-valley).
- Contrôle de chaque réplique : sonne-t-elle comme ce personnage ? Vocabulaire propre, statut par rapport aux autres (https://gamedeveloper.com/design/how-we-create-lively-game-characters-with-well-written-dialogue).
- Hades : dialogues vifs qui ramènent vite à l'action (https://gamedesignskills.com/game-design/write-script/ ; page résumée par recherche).

Grille de fiche (avis, non sourcé) : silhouette unique en noir plein ; couleur dominante ; rôle lisible au premier regard ; désir (ce qu'il veut) ; défaut (ce qui le gêne) ; tic de langage (une expression, un mot qui revient) ; objet signature.

Dialogue pour mobile (avis, non sourcé) : réplique de 12 mots maximum ; trois répliques par échange ; un seul sujet ; toujours une action au bout ; toujours un bouton « passer ».

---

## 6. Le « jus » bon marché

Sources : Martin Jonasson et Petri Purho, « Juice It or Lose It » (GDC Europe 2012, https://gdcvault.com/play/1016789/Juice-It-or-Lose), jeu simple rendu plus satisfaisant ; effets cités par une fiche secondaire : traînée de balle, secousse d'écran, anthropomorphisation, couleur d'écran, balles multiples. Jan Willem Nijman, « The Art of Screenshake » (2013) : environ 30 petits réglages, dont animation et son de base, explosions plus grosses, permanence (fumée), ralenti ; le recul de caméra et la secousse qui s'estompe vite sont décrits dans https://gamejuice.pages.dev/articles/screen-shake-guide (page vide à la lecture, donc non vérifiée). Contre-point : « Don't Juice It or Lose It » (Folmer Kelly), qui note une perte d'immersion avec l'excès.

Liste de retours à bas prix (avis, non sourcé hors mentions ci-dessus) :

| Événement | Retour visuel | Retour sonore |
|---|---|---|
| Toucher un bouton | Réduction de 10 % puis rebond | Clic court, hauteur variable |
| Capture réussie | Étirement puis écrasement, éclat de particules, mini arrêt sur image de 80 ms | Note ascendante, sa propre tonalité par type |
| Dégât | Tremblement court, clignotement blanc, chiffre qui s'envole | Impact grave |
| Coup critique | Secousse plus forte, ralenti 150 ms, zoom léger | Accord brillant |
| Évolution | Silhouette blanche, grossissement, anneau de lumière | Montée de la mélodie |
| Ramassage | Aimantation vers le joueur, étincelles | Tintement qui monte avec la série |
| Lumière rallumée | Halo qui s'élargit, couleurs qui reviennent | Couche musicale ajoutée |
| Créature au repos | Respiration (échelle ±3 %), clignement | Aucun |
| Transition d'écran | Balayage ou iris centré sur le joueur | Souffle |

Musique qui s'adapte (avis) : une boucle de base de 8 mesures, avec des couches (rythme, basse, mélodie) activées selon la zone rallumée et l'état de combat ; la même tonalité dans tout le jeu pour que les couches s'additionnent. Limite : toujours un bouton de coupure et le respect des réglages du téléphone.

---

## 7. Sessions courtes sur mobile

Sources : Duolingo sépare la série de l'objectif quotidien (+3,3 % de rétention à 14 jours, +1 % d'apprenants actifs par jour, au prix de moins d'objectifs atteints) (https://blog.duolingo.com/improving-the-streak) ; filets de sécurité contre la perte de série (https://uxdesign.cc/3-reframing-streaks-on-duolingo-5-ideas-for-a-more-healthy-and-flexible-approach-to-language-8fd89545771e) ; Slay the Spire est cité pour la facilité d'arrêt à tout instant (https://www.twoaveragegamers.com/best-roguelikes-short-sessions/).

Structure d'une session de 5 minutes (avis, non sourcé) :

| Minute | Contenu |
|---|---|
| 0 | Reprise exactement où le joueur s'était arrêté ; un seul objectif visible |
| 0 à 1 | Récolte de ce qui s'est accumulé hors-ligne (un geste) |
| 1 à 3 | Une mini-aventure : une zone à éclairer, une capture, un petit défi |
| 3 à 4 | Une décision de collection : faire évoluer, nommer, équiper |
| 4 à 5 | Un teaser clair de la prochaine fois et sauvegarde automatique |

Reprise après interruption : sauvegarde à chaque écran ; au retour, une phrase de rappel « tu étais en train de... ». Objectifs journaliers sans manipulation : trois objectifs automatiquement choisis selon ce que le joueur a fait hier, aucune pénalité pour un jour manqué, récompenses de rattrapage ; pas de série qui s'effondre (avis, appuyé par les sources Duolingo).

---

## 8. Huit pistes d'identité autour de la lumière

Avis sur l'existant : ce que je cite comme « proche » vient de recherches ci-dessus ou de la connaissance générale ; à vérifier.

| # | Piste | Proche existant | Ce qui la rendrait distincte |
|---|---|---|---|
| 1 | Types qui se combinent comme les couleurs de la lumière (rouge, vert, bleu ; mélanges) | Fusion de Cassette Beasts (https://gamedeveloper.com/design/cassette-beasts-is-a-fun-rpg-that-turns-monster-into-mixtapes) ; types classiques | Les règles viennent d'une loi physique que le joueur déduit : une créature rouge plus une verte est jaune, avec des évolutions par mélange |
| 2 | Monde dans le noir qu'on rallume | Métroidvanias à zones verrouillées | La carte elle-même se colore à mesure qu'on rallume ; la musique gagne des couches |
| 3 | Capture par apprivoisement (donner de la lumière, pas des dégâts) | Capture par usure des points de vie ; lancer de Pokémon GO | Le combat est une conversation : on apaise une créature en lui renvoyant sa couleur |
| 4 | Ombres comme créatures sauvages | Ombres de Zelda ou créatures noires courantes | Ce sont des créatures aux comportements propres qu'on peut apprivoiser aussi |
| 5 | Gardiens endormis comme patrons | Boss de donjon | Réveiller doux plutôt que vaincre ; chaque gardien est une énigme de lumière |
| 6 | Cycle jour/nuit lié à l'horloge du téléphone | Pokémon Sleep, cycles de Stardew Valley | La lumière récoltée en jouant se transforme en créature à l'aube (un seul rendez-vous naturel) |
| 7 | Créatures à rendre brillantes (variantes rares par teinte) | Variantes chromatiques de la série classique | Les variantes rares dépendent de la manière dont on a éclairé la créature, pas d'un hasard pur |
| 8 | Créatures proposées par les amis, intégrées par une teinte | Contenu communautaire (avis) | Un ami dessine la silhouette ; le jeu génère la palette avec les règles de la piste 1 |

---

## Les 12 règles à tirer pour notre jeu

1. Première capture en moins de 90 secondes après l'ouverture, sans écran de texte de plus de 12 mots (avis, ordre de grandeur à tester).
2. Chaque combat propose au moins une décision qui change l'issue, mesurable en test : deux choix différents donnent des résultats différents (Destructoid, §2).
3. Aucune créature ni aucun lieu sans silhouette unique : testé en noir plein, on distingue toutes les espèces de la même famille (Valve TF2, §5).
4. Un décor et une créature n'apparaissent ensemble que s'il existe une raison écrite (habitat, histoire) ; relecture de chaque zone par une liste de cohérence.
5. Toute énigme enseigne une seule idée, se résout par cette idée, et n'a aucun contournement physique : un testeur ne trouve pas d'autre voie (§4).
6. Chaque énigme est précédée d'une version plus simple de la même idée dans les trois écrans précédents (apprendre, tester, détourner).
7. Chaque verrou est visible avant sa clé, et la clé donne une capacité utile ailleurs (§3).
8. À tout instant, un objectif unique est affiché à l'écran en un seul geste, et le menu principal se trouve en bas, accessible à une main.
9. Chaque action du joueur produit un retour visuel et sonore en moins de 100 ms ; la liste du §6 est cochée pour capture, dégât, ramassage et évolution.
10. Une session de 5 minutes contient une récolte, une aventure, une décision de collection et un teaser ; sauvegarde automatique à chaque écran (§7).
11. Les objectifs journaliers sont choisis automatiquement et un jour manqué ne retire rien : aucun compteur de série qui retombe à zéro.
12. Chaque personnage nommé tient sur une fiche (silhouette, rôle, désir, défaut, tic de langage) et chacune de ses répliques fait 12 mots au plus.
