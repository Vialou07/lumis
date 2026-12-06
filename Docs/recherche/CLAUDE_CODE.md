# Claude Code — les faits utiles pour diriger l'équipe

Lu dans la documentation officielle le 2026-12-06 (base : https://code.claude.com/docs/en/). « Non vérifié » : la page lue ne le dit pas.
À relire si un comportement surprend : ces produits changent vite.

## Sous-agents (`sub-agents.md`)

- Fichiers dans `.claude/agents/*.md`. En-tête : seuls `name` et `description` sont obligatoires. Autres champs reconnus :
  `tools`, `disallowedTools`, `model`, `permissionMode`, `maxTurns`, `skills`, `mcpServers`, `hooks`, `memory`, `background`,
  `effort`, `isolation` (`worktree`), `color`, `autoCompactWindow`, `omitClaudeMd`. Un champ inconnu est ignoré sans erreur.
- `model` : `sonnet`, `opus`, `haiku`, `fable`, un identifiant complet, ou `inherit`. Sans ce champ : le modèle de la conversation.
- Restreindre les outils : `tools: Read, Grep, Glob` (liste blanche) ou `disallowedTools: Write, Edit` (liste noire).
- Un sous-agent peut lancer des sous-agents (trois niveaux). Pour l'interdire à un agent : retirer `Agent` de ses outils.
- Lancé depuis la conversation principale, un sous-agent part en arrière-plan ; il a alors un jeu d'outils réduit.

## Copies de travail git (`worktrees.md`)

- Pour un sous-agent : `isolation: worktree` dans son en-tête, ou le demander dans le brief. Dossier : `.claude/worktrees/<nom>/`
  (à mettre dans `.gitignore`).
- **Une copie neuve n'a pas ses dépendances** : il faut un `npm install` dedans, ou un lien vers le `node_modules` principal
  (à mettre au point au jalon 0, non vérifié sous Windows).
- Nettoyage : une copie sans changement est supprimée ; une copie avec des fichiers modifiés ou des commits est conservée.
- La branche part de la branche par défaut du dépôt, sauf réglage `worktree.baseRef: "head"`.

## Compétences (`skills.md`)

- `.claude/skills/<nom>/SKILL.md`. En-tête utile : `name`, `description`, `allowed-tools`, `model`, `context: fork` (s'exécute dans
  un sous-agent), `disable-model-invocation: true` (lancement manuel par `/nom` seulement).
- Claude la charge seul d'après `description`, ou le propriétaire tape `/nom`. Garder le fichier sous 500 lignes.

## Limites d'usage (`costs.md`, `model-config.md`)

- Deux plafonds : une fenêtre de cinq heures et un plafond hebdomadaire, partagés entre la discussion et Claude Code.
  Changer de modèle ne rend pas l'accès une fois le plafond atteint.
- Chaque sous-agent consomme en plus de la conversation. Une session longue coûte cher : tout le contexte est renvoyé à chaque requête.
- Voir ce qui reste : `/usage`. Voir ce qui remplit le contexte : `/context`.
- Modèle par défaut des offres personnelles : le plus cher. Alias : `sonnet`, `opus`, `haiku`, `fable`, `opusplan`.
- Noms exacts des offres et plafonds hebdomadaires chiffrés : non vérifié (non publiés). Le propriétaire les voit sur sa page d'usage.
- Réglage `autoContinueAtUsageLimit` : attend la remise à zéro puis continue.

## Permissions (`permission-modes.md`, `permissions.md`)

- Modes : `default` (demande pour tout sauf la lecture), `acceptEdits`, `plan`, `auto` (tout, avec un contrôle de sécurité en
  arrière-plan ; disponible sur toutes les offres), `dontAsk`, `bypassPermissions` (réservé aux machines isolées).
- Le mode se choisit dans l'interface (indicateur en bas de la zone de saisie dans VS Code). **C'est le propriétaire qui le règle.**
- Des règles `allow` et `deny` peuvent être écrites dans `.claude/settings.json` (partagé) ou `.claude/settings.local.json`
  (personnel). Forme : `Bash(npm run *)`, `PowerShell(git commit *)`. Une règle `deny` l'emporte toujours. Les règles de l'outil Bash
  et de l'outil PowerShell sont distinctes. Là encore : au propriétaire de les poser, par exemple avec `/fewer-permission-prompts`.

## Travailler sans présence (`scheduled-tasks.md`, `routines.md`, `headless.md`, `hooks-guide.md`)

- `/loop <consigne>` : Claude se relance lui-même ; ne tourne que si la session est ouverte et le PC allumé.
- Tâches planifiées locales (application de bureau) : application ouverte et ordinateur éveillé nécessaires.
- Tâches planifiées dans le cloud (`/schedule`) : tournent sans le PC, sur un clone neuf d'un dépôt GitHub ; pas d'accès aux fichiers locaux.
- `claude -p "<consigne>"` : exécution sans interface ; `--permission-mode`, `--allowedTools`, `--max-turns`. Ne pas utiliser `--bare`
  avec un abonnement (il exige une clé d'API).
- Crochets : `Stop`, `SubagentStop`, `PostToolUse`, `SessionStart`… Un crochet `Stop` peut refuser l'arrêt tant que les tests échouent
  (garde-fou contre la boucle : non vérifié).

## Mémoire et reprise (`memory.md`, `sessions.md`)

- `CLAUDE.md` : moins de 200 lignes. Les imports `@chemin` ne réduisent pas le contexte.
- Mémoire automatique par dépôt, dans `~/.claude/projects/<projet>/memory/` ; `MEMORY.md` chargé à chaque session.
- Après une compaction, `CLAUDE.md` et la mémoire sont relus depuis le disque. `/clear` entre deux sujets.
- Reprendre une session : `/resume`. Les commandes en arrière-plan ne sont pas restaurées.

## Orchestration lourde (`agent-teams.md`, `workflows.md`) — à ne pas utiliser sans demande

- Équipes d'agents : expérimentales, désactivées par défaut, chaque coéquipier a son contexte complet ; la documentation annonce
  environ sept fois la dépense d'une session.
- Flux de travail dynamiques : un script orchestre des dizaines d'agents ; se déclenche quand le propriétaire écrit « use a workflow »
  ou le mot-clé `ultracode`. Avertissement au-delà de 25 agents ou 1,5 million de tokens.
