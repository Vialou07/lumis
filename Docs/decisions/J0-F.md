# J0-F : masque ou lumieres Phaser

Choix : masque (une image de halo noir au centre transparent, qui suit le personnage). Les lumieres Phaser restent accessibles par `?lum=lumieres` pour comparer.
Mesure (Chromium headless, 390x844, ralentissement CPU, rendu logiciel, `node tests/monde/mesure.mjs <taux>`) : x4 les deux a 16,7 ms (limite de l'ecran) ; x16 masque 18,8 ms de moyenne contre 37,2 ms pour les lumieres ; x32 44 ms contre 61 ms.
Reserve : mesure sur un PC sans GPU de telephone, a refaire sur un vrai telephone ; le masque ne sait ni projeter d'ombres ni eclairer plusieurs sources avec relief, a revoir si une carte l'exige.
