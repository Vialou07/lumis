# Ce que fait le propriétaire, et rien de plus

## La première fois (cinq minutes)

1. Ouvrir VS Code sur le dossier `C:\Users\vialo\Desktop\Code\Lumis_Mobile` et se connecter à Claude Code avec le compte personnel.
2. Choisir le mode de permission dans l'indicateur en bas de la zone de saisie : « auto » évite presque toutes les demandes.
   Claude ne peut pas le régler lui-même.
3. Taper `/model sonnet` (le modèle par défaut est le plus cher).
4. Envoyer ce message, en retirant les phrases avec lesquelles tu n'es pas d'accord :

   > Reprends. Ok pour installer les outils gratuits du projet (paquets npm). Ok pour télécharger les packs gratuits listés dans
   > Docs/PROPRIETAIRE.md. Ok pour créer un dépôt GitHub public « lumis » sur mon compte et y publier le jeu.

Chaque « ok » retiré sera redemandé au moment où il bloque, une seule fois.

## Les trois téléchargements gratuits (si tu préfères les faire toi-même)

À déposer tels quels dans `ressources/_depot/`. Les adresses exactes et les licences sont dans `recherche/ASSETS_AUDIO.md`.

| Pack | Ce que c'est | Remarque |
|---|---|---|
| Ninja Adventure (Pixel-Boy, itch.io) | personnages animés avec portraits, tuiles, monstres, interface, 37 musiques, sons ; licence CC0 | prix libre : on peut mettre 0 |
| Music Loop Bundle (Tallbeard, itch.io) | plus de 200 boucles de musique entraînantes ; licence CC0 | commencer par l'archive « chiptune » |
| Kenney (kenney.nl) : Roguelike RPG, Tiny Town, RPG Audio | compléments de tuiles et de sons ; licence CC0 | facultatif au début |

Ces sites ne se laissent pas télécharger par un robot, et Claude ne contourne pas ce genre de barrière : soit tu cliques, soit tu
l'autorises à passer par ton navigateur.

## À chaque jalon (cinq à dix minutes)

Tu reçois un lien (et une notification sur ton téléphone si elle est disponible).

1. Ouvre le lien sur ton téléphone. La première fois, installe le jeu sur l'écran d'accueil : sur Android, menu du navigateur puis
   « Installer » ; sur iPhone, « Partager » puis « Sur l'écran d'accueil ».
2. Joue le temps indiqué.
3. Dis ce que tu en penses, avec tes mots, comme le 2026-12-06. Si tu veux un fil : où tu t'es ennuyé, ce qui t'a plu, ce que tu
   n'as pas compris. Tes mots sont recopiés tels quels et deviennent la liste de travail.

Au jalon 0, en plus : choisir tes musiques sur la page d'écoute (trois minutes) et dire quel téléphone tu as.

## Ce qui t'est toujours demandé, à toi seul

- Tout achat et tout abonnement. Par défaut, le projet n'utilise que du gratuit.
- Toute création de compte, toute connexion, tout mot de passe, tout code de vérification.
- La première mise en ligne publique, et tout ce qui est visible par d'autres que toi.
- Les téléchargements qui demandent un clic humain.

## Les décisions qui t'attendent (une valeur par défaut est prise si tu ne dis rien)

| Décision | Par défaut | Quand |
|---|---|---|
| Où publier | un nouveau dépôt GitHub public « lumis » sur ton compte | fin du jalon 0 |
| Ton téléphone | on suppose Android ; le jeu marche aussi sur iPhone par le lien | fin du jalon 0 |
| Le style (pixel art vu de dessus, île noire qu'on rallume) | on continue ainsi | après ton test du jalon 1 |
| Les musiques | celles que tu choisis sur la page d'écoute | fin du jalon 0 |
| Montrer le jeu à tes amis | pas avant que tu le dises | quand tu veux |
| Continuer seul après une limite d'usage | non activé (réglage `autoContinueAtUsageLimit`, à toi de voir) | quand tu veux |

## Quand tu joues à League of Legends sur ce PC

Dis-le, ou ne dis rien : avant tout travail lourd, Claude regarde si le jeu tourne. Pendant que tu joues, il ne touche pas à la
carte graphique et ne lance pas de tests visuels ; il se limite à l'écriture et aux tests légers.
