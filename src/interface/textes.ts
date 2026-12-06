/** Libellés fixes de l'interface (aucune réplique ni nom de créature : ceux-là viennent de contenu/).
 *  À migrer vers contenu/interface.json quand le dossier sera ouvert à l'interface. */
export const TEXTES = {
  titre: 'Lumis',
  toucher: 'Touche pour commencer',
  passer: 'Passer',
  suivant: 'Suivant',
  fermer: 'Fermer',
  objectif: 'Objectif',
  version: 'Version',
  panneauVide: 'Rien pour l’instant.',
  installer: 'Pour garder ta partie : Partager, puis Sur l’écran d’accueil.',
  installerBouton: 'Installer le jeu',
  onglets: [
    { id: 'equipe', nom: 'Équipe', icone: '☺' },
    { id: 'sac', nom: 'Sac', icone: '▣' },
    { id: 'quete', nom: 'Quête', icone: '✦' },
    { id: 'carte', nom: 'Carte', icone: '◇' },
    { id: 'menu', nom: 'Menu', icone: '≡' },
  ],
} as const;
