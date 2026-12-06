# Assets graphiques, créatures, musique, sons, polices : recherche au 2026-12-06

Méthode : pages lues à la date du jour (WebFetch / WebSearch seulement, aucun téléchargement). « non vérifié » = pas confirmé par une page lue.
Sites qui refusent les robots (403, non contourné) : opengameart.org (toutes les pages), itch.io (pages de listes et de recherche ; les pages de packs individuels ont répondu).

## Recommandation (10 lignes)

1. Pack de base unique : **Ninja Adventure** (Pixel-Boy), CC0, tuiles 16x16 : 50+ personnages animés avec faceset, 30+ monstres, 9 boss, tilesets, UI, 30+ effets visuels, 100+ sons, 37 musiques, 2 polices. C'est le seul pack gratuit lu qui couvre graphismes + musique + sons dans un seul style.
2. Compléments compatibles en 16x16 CC0 : Kenney Roguelike RPG Pack (1 700 assets), Roguelike Indoors (480), Tiny Town / Tiny Dungeon, Pixel UI Pack. Le style Kenney diffère de Ninja Adventure : à utiliser seulement pour combler des manques (neige, volcan, marais non vérifiés dans Ninja Adventure), après repassage sur la palette commune.
3. Créatures originales : génération locale avec FLUX.1 schnell (Apache 2.0, sorties utilisables) + LoRA pixel art sous licence compatible, quand le GPU est libre ; sinon Pixellab (essai gratuit, conditions non vérifiées). Chaîne : génération 512 px, détourage, réduction au plus proche voisin à 32x32 ou 48x48, palette commune de 32 couleurs, contour de 1 px, animation 2 images par décalage, vue de dos générée à part puis retouchée à la main.
4. Musique : base Ninja Adventure (37 pistes CC0) ; compléter avec Abstraction / Tallbeard Music Loop Bundle (CC0, 200+ boucles, étiquettes upbeat/chiptune) et Eric Skiff Resistor Anthems (CC BY 4.0, 18 pistes entraînantes). Éviter la génération IA pour le thème principal tant que la licence de sortie n'est pas claire.
5. Génération musicale locale possible : ACE-Step 1.5 (MIT, variante 2B annoncée à moins de 6 Go avec décharge CPU) ; Stable Audio Open (licence communautaire, max 47 s, meilleur pour les sons que pour la musique).
6. Sons : Ninja Adventure (100+), Kenney RPG Audio (50, CC0), Kenney Interface Sounds / Impact Sounds (CC0 d'après la liste, non ouverts), jsfxr pour les bruitages sur mesure.
7. Polices : les 2 polices de Ninja Adventure (licence non lue séparément), Monogram (CC0, accents à vérifier dans le fichier), Pixelify Sans / Silkscreen (Google Fonts, accents confirmés, texte de licence non lu).
8. Personnages non joueurs : partir des 50+ personnages de Ninja Adventure + variantes de couleurs par palette + accessoires ; pour aller au-delà, le générateur LPC (mais CC-BY-SA / GPL : partage à l'identique, donc à éviter dans le jeu final).
9. Demande un clic du propriétaire : téléchargement de Ninja Adventure (bouton itch.io, « Name your own price », 90 Mo), des Kenney (bouton, lien non direct vu), du Music Loop Bundle (bouton itch.io) ; création éventuelle d'un compte Pixellab ; aucun lien direct n'a été confirmé.
10. À tenir dès le premier jour : un fichier CREDITS.md avec, pour chaque asset, auteur, URL, licence, date de téléchargement, hash du zip ; copie du fichier de licence de chaque archive dans le dépôt.

## 1. Packs de pixel art vue de dessus

| Pack | Licence (lue) | Tuiles | Contenu (lu) | Téléchargement | Adresse | Rôle |
|---|---|---|---|---|---|---|
| Ninja Adventure | « Creative Commons Zero v1.0 Universal » (texte juridique absent de la page, fichier de licence dans le zip selon l'auteur) | 16x16 (étiquette) | 50+ personnages animés + faceset, 30+ monstres, 9 boss, 100+ objets, tilesets (sol auto-tuilé, extérieur, intérieur), 1 tileset de carte du monde, 100+ sons, 37 musiques, UI, 30+ VFX, 2 polices, projet Godot. Nombre de directions par personnage et liste des biomes : non vérifié | Bouton itch.io, prix libre (don facultatif), 90 Mo ; compte requis : non précisé | https://pixel-boy.itch.io/ninja-adventure-asset-pack | BASE UNIQUE |
| Kenney Roguelike RPG Pack | CC0 | 16x16 | 1 700 assets (ville, mobilier, boutons, panneaux, terrain) | Bouton vers une ancre de page, lien direct non confirmé | https://kenney.nl/assets/roguelike-rpg-pack | Complément terrain/ville |
| Kenney Roguelike Characters | CC0 | non précisé | 450 assets, personnages ; mise à jour 2.0 du 2024-10-17 | idem | https://kenney.nl/assets/roguelike-characters | Variantes de PNJ (assemblables) |
| Kenney Roguelike Indoors | CC0 | non précisé | 480 assets | idem | https://kenney.nl/assets/roguelike-indoors | Intérieurs |
| Kenney Tiny Town | CC0 | 16x16 | 130 assets (série Tiny) | idem | https://kenney.nl/assets/tiny-town | Village |
| Kenney Tiny Dungeon | CC0 | 16x16 | 130 assets (série Tiny) | idem | https://kenney.nl/assets/tiny-dungeon | Grotte |
| Kenney 1-Bit Pack | CC0 | 16x16 | 1 078 assets monochromes | idem | https://kenney.nl/assets/1-bit-pack | Peu utile (monochrome) |
| Kenney Pixel UI Pack | CC0 | non précisé | 750 assets (boutons, panneaux) | idem | https://kenney.nl/assets/pixel-ui-pack | Menus |
| Pixel Crawler Free (Anokolisa) | Aucune licence nommée, renvoie vers « Terms » sur Google Drive (non lues) | 16x16 | 500+ sprites, 3 héros 4 directions (WIP), 8 ennemis, 50 armes, 1 PNJ, donjon et forêt | Bouton itch.io, gratuit, 2,5 Mo | https://anokolisa.itch.io/free-pixel-art-asset-pack-topdown-tileset-rpg-16x16-sprites | À écarter : licence floue |
| Mystic Woods (Game Endeavor) | Version gratuite : « You can only use these assets in non-commercial projects » ; redistribution interdite | 16x16 | Forêt, slime, joueur face/dos ; en développement | Bouton itch.io | https://game-endeavor.itch.io/mystic-woods | NON COMMERCIAL, écarter |
| Sprout Lands (Cup Nooble) | Gratuit : non commercial seulement ; premium 3,99 $ : commercial, non redistribuable ; crédit « Cup Nooble » demandé | non précisé | Ferme, 24 animations en 4 directions (premium) | Bouton itch.io | https://cupnooble.itch.io/sprout-lands-asset-pack | Écarter (ferme, NC) |
| Biomes (Androx) | CC BY 4.0, attribution | 16x16 | Neige, désert, prairie, savane, jungle ; 11 tilesets ; pas de personnage ; **payant 3,99 $ minimum** | Après achat | https://byandrox.itch.io/biomes | Hors critère « gratuit » |
| Tiny Swords (Pixel Frog) | Usage commercial permis, modifs permises, **redistribution interdite** ; ancienne version CC0 | grille 64x64 | Unités, bâtiments, terrain, UI ; ennemis payants (15 $) | Bouton itch.io, prix libre | https://pixelfrog-assets.itch.io/tiny-swords | Style très différent, écarter |
| Liberated Pixel Cup (LPC) | Page non lue (403). D'après la recherche : CC-BY-SA 3.0 et/ou GPL 3.0, certains éléments OGA-BY ; **partage à l'identique** | 32x32 (non vérifié) | Base du générateur LPC, nombreux packs communautaires | OpenGameArt, bouton | https://opengameart.org/content/liberated-pixel-cup-lpc-base-assets-sprites-map-tiles | À éviter dans le jeu final (SA) |
| Puny Characters (Merchant Shade) | Version gratuite OpenGameArt « probablement CC0 », non confirmé ; version « Editor Edition » payante 10 $, non redistribuable | 16x16 | Sprites de base de personnages | OpenGameArt (403) | https://opengameart.org/content/puny-characters | Non vérifié |

Constat : aucun pack gratuit CC0 lu ne fournit à lui seul neige + volcan + marais + montagne. Ninja Adventure est le meilleur candidat, mais la liste de ses biomes doit être vérifiée par l'équipe dès l'ouverture du zip (non vérifié). Les packs Kenney se marient en taille (16x16) mais pas en style ; unifier par une palette commune et un contour commun.

## 2. Créatures originales

| Moyen | Licence / conditions (lues) | Quota ou matériel | Verdict |
|---|---|---|---|
| FLUX.1 schnell en local | Apache 2.0 (fiche Hugging Face, via recherche) ; usage commercial permis | 8 Go : variante quantifiée nécessaire, non mesuré | Meilleur choix local pour la licence |
| FLUX.1 dev en local | Licence non commerciale v1.1.1 ; les sorties ne sont pas des dérivés et BFL ne revendique pas de droits sur elles, mais interdit d'entraîner un modèle concurrent avec ; mise en garde : texte à relire | idem | Risqué : à éviter |
| LoRA pixel art pour FLUX (ex. prithivMLmods/Retro-Pixel-Flux-LoRA) | Licence non lue ; beaucoup sont sous FLUX dev non commercial | non vérifié | Vérifier chaque LoRA |
| Retro Diffusion | Licence non trouvée ; un acheteur a demandé de la préciser ; basé sur FLUX | 4 Go « possible » (anecdote) | Non vérifié, écarter sans réponse écrite de l'auteur |
| Pixellab (service en ligne) | « Try for free », sans carte ; quotas, prix et propriété des sorties non lus ; génère des vues 4 ou 8 directions pour la vue de dessus | non précisé | Utile pour la vue de dos ; lire ses conditions avant |
| Gemini API (images) | Selon sources secondaires, pas de quota gratuit pour les modèles d'image courants ; chiffre de 500/jour donné par d'autres blogs mais contesté | variable | Ne pas compter dessus |
| SDXL + LoRA pixel art | Licence OpenRAIL++ (non relue ici) | non vérifié | Alternative de repli |

Chaîne de retouche (méthode, pas des faits sourcés) :
1. Générer à 512 px sur fond uni, une seule description de style fixée pour toute la liste (même LoRA, même graine de style, même cadrage).
2. Détourage : rembg en ligne de commande (code MIT ; le modèle par défaut `bria-rmbg` exige un accord payant pour l'usage commercial, donc utiliser `-m u2net` ou `isnet-general-use`, dont la licence n'est pas indiquée sur la page : à vérifier). Fonctionne sur processeur, sans carte graphique.
3. Réduction au plus proche voisin (ImageMagick `-filter point -resize`) à 32 ou 48 px ; ImageMagick : licence non vérifiée ici.
4. Palette commune : quantification vers une palette fixe de 32 couleurs partagée par tous les sprites et le décor, sans lissage.
5. Contour de 1 px plus foncé, puis retouche à la main dans Pixelorama (MIT, export en ligne de commande annoncé, syntaxe non lue) ou LibreSprite (GPL-2.0 ; mode ligne de commande non confirmé).
6. Animation à 2 images : décalage vertical de 1 px du corps et de l'ombre fixe ; pas de régénération.
7. Vue de dos : la régénérer avec la même description plus « seen from behind », ou la dériver à la main (retirer le visage, garder la silhouette) ; plusieurs stades d'évolution : même famille de couleurs, accessoires ajoutés.
8. Atlas : free-tex-packer-cli (MIT ; Node 20.9 ou plus ; projet `.ftpp` créé dans l'application ; sort png/jpg/webp plus un fichier de données) ; Tiled (licence non vérifiée ici) pour les cartes.

## 3. Personnages non joueurs et portraits

| Technique | Licence | Remarque |
|---|---|---|
| Faceset fournis dans Ninja Adventure (portraits associés aux 50+ personnages) | CC0 | Point de départ ; nombre exact de variantes non vérifié |
| Variantes de couleurs par échange de palette (cheveux, peau, vêtements) sur les mêmes sprites | CC0 si source CC0 | Rapide : 20 PNJ = 20 jeux de 3 couleurs |
| Accessoires superposés (chapeau, sac, écharpe) dessinés à la main sur la grille 16x16 | original | Garantit une silhouette distincte |
| Kenney Roguelike Characters (450 assets) | CC0 | Pièces assemblables, style différent |
| Générateur LPC (Universal LPC Spritesheet Character Generator) | Majoritairement CC-BY-SA 3.0 / GPL 3.0, certains OGA-BY ; fichier CREDITS.csv par asset ; attribuer tous les auteurs | Piège : partage à l'identique ; ne pas mélanger sans avis |
| Retouche de portraits par IA locale | Voir section 2 | Une même description par personnage : âge, coiffure, accessoire, couleur dominante |

Règle de conception : chaque PNJ doit se distinguer par la silhouette (chapeau, forme de cheveux, carrure) avant la couleur, lisible en 2 secondes à 16 px.

## 4. Musique

| Source | Licence (lue) | Style / contenu | Remarque |
|---|---|---|---|
| Ninja Adventure | CC0 | 37 morceaux de jeu d'aventure | Dans le pack de base, https://pixel-boy.itch.io/ninja-adventure-asset-pack |
| Tallbeard / Abstraction Music Loop Bundle | CC0 ; crédit non obligatoire mais nom « Abstraction » demandé ; ne cautionne pas l'IA/NFT ni la revente non modifiée | 200+ boucles : ambient, chiptune, upbeat ; prix libre | https://tallbeard.itch.io/music-loop-bundle ; archives de 44 à 152 Mo, clic manuel |
| Kenney Music Jingles | CC0 | 85 assets, jingles (victoire, défaite, fanfares) | https://kenney.nl/assets/music-jingles ; contenu non écouté |
| Eric Skiff, Resistor Anthems | CC BY 4.0 (la page dit 4.0 ; badge 3.0 : incohérent) ; crédit demandé : « Music: Eric Skiff - Song Name - Resistor Anthems » + http://EricSkiff.com/music | 18 pistes entraînantes de chiptune | Lien de la piste 11 cassé sur la page ; boucles parfaites non vérifiées |
| Kevin MacLeod (incompetech) | CC BY 4.0 ; crédit visible (écran de crédits de jeu accepté) ; musique protégée par le droit d'auteur | Très grand catalogue, styles variés | https://incompetech.com/music/royalty-free/faq.html ; garder une copie de la page de chaque piste |
| Pixabay Music | Licence de contenu Pixabay : usage libre, attribution non requise, modification permise ; interdit de revendre ou distribuer seul (« standalone ») ; seul le texte complet des conditions fait foi | Grand catalogue, qualité variable | Pas de boucles garanties ; vérifier piste par piste (non vérifié) |
| Juhani Junkala, « 5 Chiptunes (Action) » | CC0 (champ de licence lu via la recherche ; page 403) ; l'auteur affiché est incohérent (SubspaceAudio) | 5 morceaux chiptune d'action | https://opengameart.org/content/5-chiptunes-action |
| Matthew Pablo, Ovani Sound, HeatleyBros | Non vérifié (pages inaccessibles ou non lues) | | À écarter sans vérification |

Génération de musique

| Outil | Conditions lues | Matériel | Verdict |
|---|---|---|---|
| ACE-Step 1.5 (local) | Licence MIT ; durée de 10 s à 10 min ; la page ne dit rien sur la propriété de la sortie et demande de déclarer l'usage d'IA et de vérifier l'originalité | DiT 2B : moins de 6 Go avec INT8 et décharge CPU ; variantes XL : 12 Go minimum | Meilleur modèle libre local ; à n'utiliser que quand le propriétaire ne joue pas |
| Stable Audio Open 1.0 (local) | Licence communautaire Stability ; gratuit sous 1 M$ de revenu annuel ; inscription requise pour usage professionnel ; le texte cité dit « You own any outputs » dans la mesure permise par la loi | Jusqu'à 47 s en 44,1 kHz ; faible en musique, meilleur en bruitages | Utile pour sons et courtes boucles |
| Suno | Offre gratuite : usage non commercial seulement, Suno garde la propriété ; pas de licence rétroactive après abonnement ; règles de téléchargement de 2026 vues seulement dans des blogs | en ligne | Interdit pour un jeu diffusé |

Meilleur résultat par usage (jugement, aucune écoute faite) : titre : Eric Skiff ou piste Ninja Adventure ; village : boucle Abstraction « upbeat/ambient » ; route : chiptune Abstraction ; combat : Skiff (rythme soutenu) ; chef : Kevin MacLeod (catégorie action) ou Juhani Junkala ; victoire : Kenney Music Jingles ; grotte : boucle ambient Abstraction. Écouter et valider avec le propriétaire avant adoption.

## 5. Sons

| Source | Licence | Contenu | Remarque |
|---|---|---|---|
| Ninja Adventure | CC0 | 100+ effets | Pack de base |
| Kenney RPG Audio | CC0 | 50 fichiers : pas, armes (étiquettes foley, footstep, weapon) | https://kenney.nl/assets/rpg-audio |
| Kenney Interface Sounds, UI Audio, Impact Sounds, Digital Audio | CC0 d'après la règle générale de Kenney ; chaque page non ouverte | Interface, impacts | https://kenney.nl/assets/category:Audio |
| jsfxr (navigateur) | Code sous UNLICENSE ; la page affiche « Unrestricted commercial use » ; licence des sons générés non précisée | Générateur de bruitages 8 bits, export WAV, gratuit et illimité | https://sfxr.me/ ; idéal pour capture, soin, cris stylisés |
| Freesound (CC0 filtrés) | Non vérifié ; compte requis pour télécharger | | Éviter |

Kenney, texte lu : « Attribution is not required », usage commercial permis, texte juridique CC0 dans le fichier de licence de chaque archive.

## 6. Polices pixel art avec accents

| Police | Licence | Accents | Remarque |
|---|---|---|---|
| Pixelify Sans, Silkscreen (Google Fonts) | Texte non lu (connue comme SIL OFL, non vérifié) | La page indique la prise en charge des caractères latins accentués | https://fonts.google.com/specimen/Pixelify+Sans |
| Monogram (datagoblin) | CC0 v1.0 | Jeux de caractères incluant español, português : probable, à vérifier dans le fichier | Largeur fixe de 5 px ; https://datagoblin.itch.io/monogram |
| 2 polices de Ninja Adventure | CC0 (pack) | Non vérifié | Cohérent avec le style |
| Press Start 2P, m5x7, VT323 | Non vérifié | Non vérifié | Non retenues |

Test à faire : afficher « é è ê à ù ç î ô œ É À » à la taille réelle du téléphone avant adoption.

## 7. Obligations pratiques et pièges

| Sujet | Règle |
|---|---|
| Fichier de crédits | Une ligne par asset : nom, auteur, URL, licence exacte, date, hash SHA-256 du zip, fichiers utilisés ; copier le fichier de licence de chaque archive dans `Docs/licences/` ; écran de crédits dans le jeu (exigé pour CC BY : Skiff, MacLeod, Androx) |
| Mise à jour | Toute entrée d'asset sans ligne de crédit est refusée à la fusion ; relire le CREDITS.csv du générateur LPC s'il est utilisé |
| Packs « gratuits » non redistribuables | Mystic Woods gratuit (non commercial), Sprout Lands gratuit (non commercial), Tiny Swords (redistribution interdite) : ne jamais commiter les archives brutes dans un dépôt public ; les sprites modifiés restent soumis aux mêmes règles |
| Partage à l'identique | CC-BY-SA / GPL (LPC) : les œuvres dérivées (retouches) doivent garder la même licence ; à éviter |
| Sorties d'IA | Respecter la licence du modèle ET celle de la LoRA ; FLUX dev = non commercial ; Suno gratuit = non commercial ; conserver prompt, modèle, version, date ; propriété des sorties incertaine selon les pays |
| Dépôt public | Un dépôt public qui contient des assets CC0 est sans risque ; pour les assets CC BY garder l'attribution ; ne rien publier de l'offre payante d'autrui |
| Marques | Ne pas imiter de créatures existantes ; Pixabay interdit les marques reconnaissables |
| Preuve | Garder une capture ou copie de chaque page de licence à la date du téléchargement (les licences d'itch.io peuvent changer) |

## Actions humaines et points non vérifiés

- Clic manuel : Ninja Adventure, Kenney (packs ciblés), Music Loop Bundle (choisir l'archive chiptune de 44 Mo d'abord) ; compte Pixellab si retenu. Aucun lien de téléchargement direct n'a été confirmé.
- Non vérifié : liste des biomes de Ninja Adventure, nombre de directions des personnages, texte juridique CC0 dans le zip, licence des 2 polices, licence de chaque LoRA, conditions Pixellab, licence ImageMagick et Tiled, texte de licence OFL des polices Google, qualité de boucle des musiques, OpenGameArt entier (403).
