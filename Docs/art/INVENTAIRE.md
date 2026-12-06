# Inventaire des images (J0-D, version Kenney)

Régénération : `python -I outils/art/tuiles.py <tiny-town> <roguelike-rpg> ressources/images`, puis `personnages.py ressources/images`, puis `planche.py ressources/images` (archives dans ressources/_depot, dézippées hors du dépôt).

- Palette : outils/art/palette.py (32 couleurs, contour unique 3f2631 ajouté par script pour les personnages).
- tuiles.png/json : 86 tuiles 16 px, 12 colonnes. Sols pleins (herbe, herbe_sombre, chemin, pave, eau, sol_*) ; le reste est transparent, à poser sur un sol. Liste `bloquant` dans le json.
- personnages.png/json : joueur, mirabelle, bruyere, aubette, quinquet, cierge. 4 directions (bas, haut, gauche, droite) x 3 images (repos, pas_a, pas_b). Marche : repos, pas_a, repos, pas_b.
- Manque : créatures, portraits, biomes autres que sous-bois et village, intérieur peu contrasté, animations d'eau et de lumière, ombres portées.
- Ninja Adventure (extrait) : biome ruines moussues très beau mais sans village intact ni intérieurs ni personnages utilisables ; à reprendre si le pack complet arrive.
