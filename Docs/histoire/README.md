# Docs/histoire : mode d'emploi

- `BIBLE.md` : la question centrale, sa réponse, trois retournements, le fil des chapitres. Deux pages. Source de vérité.
- `contenu/personnages/<id>.json` : une fiche par personnage nommé (8 fiches). `id` en minuscules sans accent.
- `contenu/dialogues/<sequence>.json` : une séquence = une liste de scènes. Les 10 premières minutes sont les fichiers `01_` à `06_`.
- `contenu/quetes/<id>.json` : texte et étapes de quête ; chaque étape pointe vers un dialogue par son `id`.

## Format d'un dialogue
```
{ "id": "02_choix_lumi", "temps": "0:45",
  "scenes": [ { "id": "...", "question": "ce que la scène pose ou résout",
      "lignes": [ { "qui": "mirabelle", "texte": "12 mots au plus." } ],
      "choix": [ { "texte": "...", "va": "id_de_scene" } ]  } ] }
```
Règles : `qui` est un id de fiche, ou `narration`, ou `joueur`. 12 mots au plus par réplique, trois répliques par échange,
un seul sujet par scène, toujours une action au bout, le bouton « passer » est géré par l'interface.
Marqueurs remplacés à l'exécution : `{joueur}`, `{lumi_depart}`, `{lumi_rouge}`, `{lumi_vert}`, `{lumi_bleu}`,
`{lumi_sauvage}`, `{lumi_rivale}`, `{lumi_evolue}`. Aucun nom de créature écrit en dur.
