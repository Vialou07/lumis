# Reprise — où on en est et quoi faire maintenant

Mis à jour le 2026-12-06 (préparation du dossier). À tenir à jour à chaque lot.

## État

- **Rien n'est construit.** Le dossier contient les documents, les fiches d'agents et un dépôt git local (branche `main`).
  Aucune dépendance n'est installée, aucun dépôt distant n'existe, aucun pack n'est téléchargé.
- La première version du jeu (3D, Unreal) est en pause dans `Desktop/Code/Jeu_Unreal_Engine` après le verdict du propriétaire
  (`CRITIQUE_2026-12-06.md`). Elle sert de réserve d'idées et de leçons, pas de base de code.
- Quatre recherches ont été faites le 2026-12-06 (`recherche/`). Elles ont des trous, signalés « non vérifié » dans chaque fichier.

## Prochaine action

1. Vérifier ce que le propriétaire a accordé dans son premier message (`PROPRIETAIRE.md`) : installation des paquets npm,
   téléchargement des packs, dépôt GitHub public. Ce qui manque se demande une fois, au moment où ça bloque.
2. Lancer la **vague 0.1** de `PLAN.md` : les quatre briefs y sont prêts (J0-A, J0-B, J0-C, J0-D). J0-D attend les packs dans
   `ressources/_depot/` ; s'ils n'y sont pas, lancer les trois autres et le signaler.
3. À la fusion de J0-A, lancer la vague 0.2. J0-I (mise en ligne) attend l'accord pour le dépôt.
4. Fin du jalon 0 : lien de préproduction au propriétaire, avec les quatre demandes de `PLAN.md` (trois minutes pour lui).

## Commandes

Aucune n'existe encore : elles sont définies dans `TECHNIQUE.md` et créées par le lot J0-A. Les recopier ici dès qu'elles marchent.

## Ce qui n'est pas vérifié (à lever au jalon 0)

- Les versions des outils viennent d'une recherche web du 2026-12-06, pas d'une installation.
- Le chargement des cartes Tiled dans Phaser 4, le coût des lumières sur téléphone, la recette des copies de travail git sous Windows.
- Le contenu exact du pack de base (biomes, nombre de directions des personnages) : l'archive n'a pas été ouverte.
- Aucune musique n'a été écoutée par qui que ce soit.
- Le type de téléphone du propriétaire (Android supposé).
- Les trois idées propres au jeu n'ont été testées par personne.

## Dépense par vague

| Vague | Agents | Tokens (d'après `/usage`) | Remarque |
|---|---|---|---|
| préparation du 2026-12-06 | 4 recherches | environ 430 000 au total (55 000 à 180 000 chacune) | faite par la session précédente, sur un autre compte |

## Pièges déjà payés (ne pas les repayer)

- **Des tests verts ne disent rien de l'amusement.** La première version passait tous ses tests et le propriétaire l'a trouvée
  « bien nulle ». D'où la grille et le joueur critique de `QUALITE.md`.
- **Un test long tue le rythme de travail.** Une chaîne de 45 minutes a été relancée huit fois. Ici, tout ce qui dépasse trois
  minutes tourne en arrière-plan et le cœur du jeu se teste sans affichage.
- **Un agent repris trop longtemps coûte une fortune** (400 000 tokens relus à chaque tour). Agents neufs, briefs courts.
- **Documents mis à jour à la fin = documents perdus.** La machine s'est arrêtée en pleine session le 2026-12-06.
- **Une commande lourde qui n'aboutit pas : lire la mémoire avant de relancer** (voir `CLAUDE.md`, section machine).
- **Un chemin Windows écrit dans une chaîne Python ou JavaScript** (`Tools\fenetre.ps1`) a été corrompu en caractères de contrôle
  dans la documentation. Écrire les chemins avec des barres obliques ou vérifier après écriture.
- **Un message de commit avec des guillemets doubles** passé à git depuis PowerShell 5 casse la commande : pas de guillemets doubles
  dans le message, ou `git commit -F fichier`.
- **Un site qui bloque les robots ne se contourne pas** : on le note et on demande un clic au propriétaire.
