# Dépenser peu de tokens et ne jamais tout brûler d'un coup

Constats payés sur la première version (2026-12-05) : une session du modèle le plus cher qui fait tout elle-même ; des agents
repris jusqu'à 400 000 tokens de contexte ; un test de 45 minutes relancé huit fois ; des documents mis à jour seulement à la fin,
donc perdus quand la machine s'est arrêtée. Les règles ci-dessous viennent de là. Les faits sur Claude Code sont dans
`recherche/CLAUDE_CODE.md`.

## Les règles

1. **Le chef d'orchestre tourne en Sonnet.** Les offres personnelles démarrent sur le modèle le plus cher par défaut : taper
   `/model sonnet` en début de session. On monte d'un cran pour trois choses seulement : l'architecture du jalon 0 (une fois),
   le joueur critique à la fin d'un jalon, un bug qui a résisté à deux essais.
2. **Il délègue et lit des comptes rendus**, pas du code. Brief de dix lignes (`EQUIPE.md`), réponse de quinze.
3. **Des vagues de 3 ou 4 agents au plus.** Chaque agent consomme le quota du compte comme une session entière. Regarder `/usage`
   avant chaque vague : si la fenêtre de cinq heures est déjà bien entamée, lancer une vague légère (contenu, relecture) ou attendre.
4. **Des agents neufs.** Jamais de reprise au-delà de 150 000 tokens de contexte : un nouvel agent, un brief à jour.
5. **Les documents sont la mémoire, tenus à jour à chaque lot**, pas en fin de session. Un arrêt de la machine ou une limite
   d'usage ne doit rien faire perdre : `Docs/REPRISE.md` dit toujours quoi faire ensuite.
6. **Du contenu en données, pas en code.** Ajouter une créature, un personnage, une carte, une quête ne touche à aucun fichier `src/`.
7. **Un outil pour tout ce qui se fait deux fois** (`outils/`, commandes `npm run`), puis une compétence dans `.claude/skills/`
   quand c'est une suite d'étapes (nouvelle créature, nouvelle zone, livraison).
8. **Des tests en étages et des sorties courtes** (`QUALITE.md`) : une ligne par étage vert, le détail seulement en cas d'échec.
   Aucun agent n'attend un test long.
9. **Les images coûtent cher à lire.** Une planche par vérification visuelle ; en routine, seul le joueur critique lit des planches.
10. **Un jalon par session.** `/clear` entre deux jalons. `CLAUDE.md` reste sous 200 lignes et renvoie aux documents au lieu de les recopier.
11. **Pas de navigation web pas à pas** quand une commande ou une API fait le travail.
12. **Générations d'images et de musique par lots préparés** : tous les textes prêts, la liste relue, puis un seul passage.
    La carte graphique du PC ne sert que si le propriétaire ne joue pas (règle de la machine dans `CLAUDE.md`).
13. **Rien de massif sans demande du propriétaire** : pas d'équipes d'agents expérimentales (la documentation annonce environ sept
    fois la dépense d'une session), pas de flux de travail à dizaines d'agents. Les vagues de la règle 3 suffisent.

## Ordres de grandeur (à corriger après la première vague, avec `/usage`)

| Élément | Estimation | D'où elle vient |
|---|---|---|
| Un lot de code ou de contenu en Sonnet | 50 000 à 150 000 tokens | mesuré sur les agents de la première version |
| Une recherche web | 55 000 à 180 000 tokens | mesuré le 2026-12-06 (quatre recherches) |
| Jalon 0 (socle) | 6 à 8 lots | estimation |
| Jalon 1 (tranche de cinq minutes) | 10 à 14 lots | estimation |

Ce sont des estimations, pas des mesures de ce projet. Après chaque vague, noter la dépense réelle dans `Docs/REPRISE.md`.

## Avancer sans le propriétaire

- **Mode de permission** : c'est lui qui le choisit (indicateur en bas de la zone de saisie dans VS Code). Le mode « auto » évite
  l'essentiel des demandes. Claude ne modifie jamais ses propres permissions ; s'il y a encore des demandes répétées, le lui dire
  une fois, avec la commande exacte en cause.
- **Limite d'usage atteinte** : le travail s'arrête proprement parce que `REPRISE.md` est à jour. Un réglage de Claude Code permet
  d'attendre la remise à zéro et de continuer seul (`autoContinueAtUsageLimit`) : c'est au propriétaire de l'activer s'il le veut.
- **Enchaîner les vagues** : `/loop` sans intervalle relance le travail tant que la session est ouverte et le PC allumé.
- **Prévenir le propriétaire** : aux fins de jalon seulement, par une notification sur son téléphone si l'outil est disponible
  dans la session, avec le lien de test.
- **Plus tard**, quand le dépôt sera sur GitHub : une tâche planifiée dans le cloud peut faire tourner le joueur critique et le tri
  des bugs sans que le PC soit allumé. Pas avant le jalon 2, et seulement s'il est d'accord.
