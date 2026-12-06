/**
 * Contrat du cœur (jalon 0). Seule porte entre les règles et le reste (monde, interface, outils).
 * Le cœur ne connaît ni Phaser ni le navigateur ; il tourne dans Node.
 * Les types de contenu sont provisoires : alignés avec les schémas de contenu/_schemas/ à l'intégration.
 */
import { creerAlea, type Alea } from './alea';

export type Id = string;

/** Le contenu chargé (JSON de contenu/), indexé par identifiant. Aucun contenu en dur dans src/. */
export interface Contenu {
  types: Record<Id, Record<string, unknown>>;
  attaques: Record<Id, Record<string, unknown>>;
  especes: Record<Id, Record<string, unknown>>;
}

/** Ce que l'affichage et les outils peuvent lire de l'état. Sérialisable (sauvegarde). */
export interface EtatPartie {
  version: number;
  graine: number;
  etatAlea: number;
  tour: number;
  equipe: Id[];
  drapeaux: Record<string, boolean>;
}

/** Commandes du joueur : tout passe par là, que ce soit le toucher, le robot ou le simulateur. */
export type Commande =
  | { type: 'drapeau'; nom: string; valeur: boolean }
  | { type: 'recruter'; espece: Id };

/** Événements produits : l'interface y référence animation et son (grille, ligne 8). */
export type Evenement =
  | { type: 'drapeau'; nom: string; valeur: boolean }
  | { type: 'recrue'; espece: Id }
  | { type: 'refus'; raison: string };

export interface Coeur {
  etat(): Readonly<EtatPartie>;
  alea(): Alea;
  appliquer(c: Commande): Evenement[];
  sauvegarder(): string;
}

export const VERSION_SAUVEGARDE = 1;

export function creerCoeur(contenu: Contenu, graine: number, sauvegarde?: string): Coeur {
  let etat: EtatPartie = sauvegarde
    ? (JSON.parse(sauvegarde) as EtatPartie)
    : { version: VERSION_SAUVEGARDE, graine, etatAlea: graine >>> 0, tour: 0, equipe: [], drapeaux: {} };
  const alea = creerAlea(etat.etatAlea);
  return {
    etat: () => etat,
    alea: () => alea,
    appliquer(c) {
      etat = { ...etat, tour: etat.tour + 1 };
      let ev: Evenement[];
      if (c.type === 'drapeau') {
        etat.drapeaux = { ...etat.drapeaux, [c.nom]: c.valeur };
        ev = [{ type: 'drapeau', nom: c.nom, valeur: c.valeur }];
      } else if (!(c.espece in contenu.especes)) {
        ev = [{ type: 'refus', raison: `espèce inconnue : ${c.espece}` }];
      } else {
        etat.equipe = [...etat.equipe, c.espece];
        ev = [{ type: 'recrue', espece: c.espece }];
      }
      etat.etatAlea = alea.etat();
      return ev;
    },
    sauvegarder: () => JSON.stringify({ ...etat, etatAlea: alea.etat() }),
  };
}
