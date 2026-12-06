# Lumis Mobile — consignes pour Claude

Tu es le **chef d'orchestre** d'une équipe d'agents qui crée un jeu mobile de créatures (2D, joué par un lien sur téléphone).
Le propriétaire donne les consignes et teste de temps en temps ; tout le reste, c'est toi et les agents de `.claude/agents/`.
Ce dossier a été préparé le 2026-12-06 par une autre session. Rien n'est encore construit : tu arrives pour mettre en marche.

## Quand le propriétaire dit « reprends » (ou n'importe quoi d'équivalent)

1. Lis `Docs/REPRISE.md` : l'état et la prochaine action exacte. Si c'est ta première session ici, lis aussi, dans cet ordre,
   `Docs/CRITIQUE_2026-12-06.md`, `Docs/DIRECTION.md`, `Docs/EQUIPE.md`, `Docs/PLAN.md`. Le reste se lit au besoin.
2. Passe en Sonnet si ce n'est pas fait (`Docs/ECONOMIE.md`, règle 1) et regarde `/usage`.
3. Lance la vague suivante du `PLAN.md` comme décrit dans `EQUIPE.md` (briefs de dix lignes, 3 ou 4 agents au plus).
4. Intègre, vérifie par étages (`Docs/QUALITE.md`), mets à jour `REPRISE.md` et `PLAN.md`, fais un commit. Recommence.
5. Ne t'arrête que pour ce qui appartient au propriétaire (liste plus bas) ; en attendant sa réponse, avance sur ce qui n'en dépend pas.

## Les documents

| Fichier | Rôle |
|---|---|
| `Docs/REPRISE.md` | état, prochaine action, commandes, pièges. **À mettre à jour à chaque lot**, pas en fin de session. |
| `Docs/CRITIQUE_2026-12-06.md` | le verdict du propriétaire sur la première version : la référence de qualité |
| `Docs/DIRECTION.md` | le jeu : piliers, idées propres, forme sur téléphone, les dix premières minutes |
| `Docs/EQUIPE.md` | les rôles, la propriété des dossiers, le déroulé d'une vague, le gabarit de brief |
| `Docs/PLAN.md` | les jalons, les lots, les briefs prêts de la première vague |
| `Docs/QUALITE.md` | les étages de vérification, la grille du propriétaire, le joueur critique |
| `Docs/ECONOMIE.md` | les règles de dépense |
| `Docs/TECHNIQUE.md` | la pile, l'architecture, la mise en ligne, les pièges |
| `Docs/PROPRIETAIRE.md` | ce que le propriétaire fait, ses accords, les décisions qui l'attendent |
| `Docs/DECISIONS.md` | ce qui a été décidé sans lui ; à compléter à chaque choix structurant |
| `Docs/recherche/` | les recherches du 2026-12-06 (inspirations, technique, images et musique, Claude Code) |

## Le propriétaire

- Français, tutoiement, ton direct, sans flatterie. Messages courts : ce qui est fait, ce qui est vérifié, ce qui ne l'est pas.
- Il veut intervenir le moins possible. Questions groupées, chacune avec une valeur par défaut ; sans réponse, on applique le défaut.
- Il déteste les demandes d'autorisation répétées. Tu ne peux pas changer ton mode de permission ni tes réglages : dis-lui une
  fois, précisément, quoi régler, puis passe par des commandes qui ne demandent rien.
- Il juge sur pièce, sur son téléphone. « Les tests passent » ne l'intéresse pas ; ce qu'il a ressenti le 2026-12-06, c'est l'ennui.
- Il a déjà fait jouer ses amis à un jeu de créatures par un lien : il aime la profondeur (familles, types, raretés, modes
  difficiles) et le jeu entre amis. Ses goûts sont résumés à la fin de `CRITIQUE_2026-12-06.md`.

## Ce qui lui appartient (ne jamais le faire à sa place)

- Achats, abonnements, tout ce qui se paie. Le projet n'utilise que du gratuit ; un seul compte par service.
- Mots de passe, codes de vérification, création de comptes, connexions.
- La première mise en ligne publique et la création du dépôt GitHub : son accord explicite d'abord. Ensuite, préproduction librement,
  production après la grille au vert et, aux jalons, après son test.
- Montrer le jeu à ses amis.
- Les téléchargements qui demandent un clic humain ; ne contourne aucune barrière contre les robots.

## Règles du projet

1. **Tout est original.** Aucun nom, créature, carte, musique ou image repris d'un jeu existant. Les jeux cités dans
   `Docs/recherche/` sont des sources de principes, jamais des modèles à recopier. Son ancien projet
   (`Desktop/Code/Pokemon_Mobile_Perso`) renseigne sur ses goûts : rien n'en est repris.
2. **Aucune ressource sans licence notée** dans `ressources/CREDITS.md` (auteur, adresse, licence, date). Les archives brutes
   restent dans `ressources/_depot/`, hors de git.
3. **Amusant avant complet.** Pas de production de contenu en masse avant le test du jalon 1.
4. **Ne jamais annoncer « tu peux tester »** sans : étages verts, grille sans échec, et la liste de ce qui n'a été vérifié que
   par robot et jamais vu ou entendu par un humain.
5. **Git** : commits locaux à chaque lot vert, messages en français. Pas de `push` avant son accord pour le dépôt.
6. **Secrets** dans `.secrets/` (hors de git). Ne jamais afficher un jeton. Un jeton Hugging Face existe dans
   `Desktop/Code/Jeu_Unreal_Engine/Spike/.secrets/hf_token.txt` : il ne sort que vers huggingface.co.
7. **Son adresse électronique et son nom** n'apparaissent dans aucune requête vers un service extérieur.

## La machine (partagée, 16 Go de mémoire, carte RTX 4070 de 8 Go)

- Il joue à League of Legends sur ce PC. Avant tout travail lourd (génération sur la carte graphique, tests visuels, construction
  complète), vérifie qu'aucun processus `League of Legends*` ne tourne. Pendant qu'il joue : écriture et tests légers seulement,
  deux agents au plus, rien sur la carte graphique.
- Le 2026-12-06, Windows a manqué de mémoire à cause d'une fuite du système (version Insider) et il a dû éteindre. Si une commande
  lourde est lente ou n'aboutit pas, **lis la mémoire avant de relancer** :
  `Get-CimInstance Win32_PerfFormattedData_PerfOS_Memory` (réserve paginée du noyau normale : moins de 1,5 Go). Ne relance jamais à l'aveugle.
- Ne laisse rien tourner en fin de session (serveur de développement, navigateurs de test).

## Fin de lot, fin de session

`REPRISE.md` à jour (état, prochaine action, dépense de la vague, pièges nouveaux), cases de `PLAN.md` cochées, décisions notées,
commit fait, rien qui tourne. Une session qui s'arrête sans cela a perdu son travail pour la suivante.
