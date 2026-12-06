# Technique — la pile, l'architecture, la mise en ligne

Le détail des vérifications et les adresses des sources sont dans `recherche/TECHNIQUE.md` (lu le 2026-12-06).
Rien de ce document n'est encore installé ni construit : c'est le travail du jalon 0.

## La pile retenue

| Rôle | Outil | Version lue le 2026-12-06 | Pourquoi |
|---|---|---|---|
| Moteur 2D | Phaser (licence MIT) | 4.2.1 | cartes en tuiles au format Tiled, lumières 2D, particules, tactile, mise à l'échelle mobile ; tout en fichiers texte |
| Langage et construction | TypeScript, Vite | Vite 8.4.1 | démarrage instantané, rechargement à chaud |
| Tests | Vitest ; Playwright en taille de téléphone | 5.1.2 ; 1.65 | le cœur du jeu se teste en millisecondes, sans écran |
| Cartes | format JSON de Tiled, produit par notre compilateur à partir de cartes en texte | 1.12.2 | un agent écrit une grille de caractères, pas un fichier d'éditeur graphique |
| Menus | HTML et CSS par-dessus le canvas | — | texte net, mise en page rapide, zone du pouce |
| Diffusion | application web installable (PWA) sur GitHub Pages | — | un lien suffit, sur Android comme sur iPhone ; seule voie pour iPhone sans Mac |

Écartés : Godot (export web lourd, contraintes sur iPhone), PixiJS (pas de cartes en tuiles intégrées), une application Android
en premier (Google impose depuis le 30/09/2026 une vérification des développeurs ; la PWA l'évite). Déjà sur le PC : Node 24,
npm 11, Python 3.12, git, GitHub CLI connecté, Java 17.

## L'architecture en une page

```
src/coeur/       les règles, sans aucun affichage : combat, couleurs, apprivoisement, quêtes, progression, sauvegarde
src/coeur/api.ts la seule porte entre le cœur et le reste (contrat fixé au jalon 0)
src/monde/       cartes, déplacement au toucher, caméra, obscurité et lumière, personnages, créatures visibles
src/interface/   menus, dialogues, écran de combat, barre du bas (HTML et CSS)
src/jus/         animations, particules, transitions, secousses
src/audio/       lecture des musiques et des sons, couches qui s'ajoutent
contenu/         tout le contenu en données (JSON) + contenu/_schemas/ ; contenu/cartes/ : cartes en texte et leurs fiches
ressources/      images, audio, polices ; CREDITS.md ; ressources/_depot/ : archives téléchargées, jamais commitées
outils/          vérificateur, compilateur de cartes, simulateur, robot joueur, frise du rythme, planche, livraison, art
tests/           tests du cœur et parcours du robot
Docs/            la mémoire du projet
```

Trois principes :
1. **Le cœur ne connaît ni Phaser ni le navigateur.** Il tourne dans Node. Le robot, le simulateur et le jeu utilisent le même code.
2. **Le hasard est semé** (graine) : un combat ou un parcours se rejoue à l'identique, donc un bug se reproduit.
3. **Le contenu ne vit que dans `contenu/`.** Aucun nom de créature, aucun dialogue, aucune coordonnée dans `src/`.

## Les commandes (une seule porte d'entrée : `npm run …`)

| Commande | Effet |
|---|---|
| `dev` | le jeu en local, rechargement à chaud |
| `verif`, `cartes`, `sim`, `test`, `rythme`, `visuel` | les étages de `QUALITE.md` |
| `auto` | choisit les étages d'après les fichiers modifiés |
| `planche` | assemble les captures en une image |
| `livrer:preprod`, `livrer:prod` | construit et publie |

## Les cartes en texte

Une carte est un dossier de `contenu/cartes/<id>/` : `fiche.md` (à quoi sert le lieu, par où on passe, ses repères, ce qu'on y
apprend), `sol.txt`, `decor.txt` (grilles de caractères avec légende), `objets.json` (personnages, créatures, portes, fanaux,
sorties). Le compilateur produit le JSON pour Phaser et calcule, pour chaque étape de la quête, l'ensemble des cases atteignables :
c'est lui qui prouve qu'une porte ne se contourne pas et qu'on ne peut pas aller là où rien n'est prévu.

## Mise en ligne

- Dépôt GitHub **public** (obligatoire pour GitHub Pages sur un compte gratuit) : sa création et la première publication demandent
  l'accord du propriétaire (`PROPRIETAIRE.md`). Tant qu'il n'a pas dit oui, tout reste en commits locaux.
- Deux adresses : `…/preprod/` (chaque fin de vague visible) et la racine (production, ce que voient ses amis).
  Préproduction d'abord, toujours. Production seulement après la grille au vert et, aux jalons, après son test.
- Numéro de version affiché dans le menu ; une ligne par livraison dans `Docs/LIVRAISONS.md`.
- Test sur le vrai téléphone : par le lien de préproduction (HTTPS). Le serveur local en HTTP ne permet ni installation ni hors-ligne.

## Pièges connus (les plus coûteux d'abord)

1. **iPhone** : Safari efface les sauvegardes d'un site après sept jours sans visite, sauf si le jeu est installé sur l'écran
   d'accueil. Prévoir dès le jalon 1 un message d'installation, et un export de la sauvegarde ; la sauvegarde en ligne vient au jalon 4.
2. **Lumières de Phaser 4** : elles empêchent le regroupement des images à l'affichage. Les activer là où c'est utile et mesurer
   sur un téléphone moyen. L'obscurité peut aussi se faire par un simple masque : choisir au jalon 0, mesure à l'appui.
3. **Son** : bloqué jusqu'au premier toucher ; pas de fichiers `.ogg` (Safari ne les lit pas) : livrer en `.m4a` et `.mp3`.
4. **Installation sur iPhone** : pas d'invite automatique ; il faut expliquer « Partager, puis Sur l'écran d'accueil » dans le jeu.
5. **Playwright n'est pas Safari** : son moteur WebKit sous Windows approche le comportement d'un iPhone sans le garantir. Un vrai
   iPhone reste nécessaire avant de dire que ça marche sur iPhone.
6. **Copies de travail git** : une copie neuve n'a pas ses dépendances (`node_modules`). Recette à mettre au point au jalon 0.
7. **Pixel art** : mise à l'échelle par multiples entiers, sans lissage, sinon tout est flou.

## À vérifier au jalon 0, avant de s'y fier

Le chargement des cartes Tiled dans Phaser 4 (page de documentation tronquée lors de la recherche) ; le coût réel des lumières sur
un téléphone ; la taille du premier chargement ; l'installation de la PWA sur le téléphone du propriétaire ; la mise à jour du jeu
installé quand une nouvelle version sort.
