/** Lecture d'une carte de contenu/cartes/<id>/ : sol.txt (# bloqué, . chemin, , herbe), decor.txt (lettres de la légende), objets.json.
 *  Aucune coordonnée en dur : tout vient des fichiers. Les règles (qui bloque) viennent de tuiles.json. */
import type { Case } from './chemin';

export interface Zone { x0: number; y0: number; x1: number; y1: number }
export interface Perso { id: string; x: number; y: number; dir: 'bas' | 'haut' | 'gauche' | 'droite'; raison: string }
export interface Carte {
  id: string; largeur: number; hauteur: number; sol: string[]; decor: string[]; depart: Case;
  legende: Record<string, string>; zones: { pave: Zone[]; clair: Zone[] }; personnages: Perso[];
}
export interface Tuiles { taille: number; colonnes: number; tuiles: Record<string, number>; bloquant: string[] }

const textes = import.meta.glob('/contenu/cartes/*/*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const jsons = import.meta.glob('/contenu/cartes/*/objets.json', { import: 'default', eager: true }) as Record<string, any>;

export function lireCarte(id: string, sol: string, decor: string, objets: any): Carte {
  const lignes = (t: string) => t.split(/\r?\n/).filter((l) => l.length);
  const s = lignes(sol), d = lignes(decor);
  return {
    id, largeur: s[0].length, hauteur: s.length, sol: s, decor: d, depart: objets.depart,
    legende: objets.legende ?? {}, zones: { pave: objets.zones?.pave ?? [], clair: objets.zones?.clair ?? [] },
    personnages: objets.personnages ?? [],
  };
}

export function chargerCarte(id: string): Carte {
  const base = `/contenu/cartes/${id}/`;
  const sol = textes[base + 'sol.txt'], decor = textes[base + 'decor.txt'], objets = jsons[base + 'objets.json'];
  if (!sol || !decor || !objets) throw new Error(`carte introuvable : ${id}`);
  return lireCarte(id, sol, decor, objets);
}

export const dansZone = (zs: Zone[], x: number, y: number) => zs.some((z) => x >= z.x0 && x <= z.x1 && y >= z.y0 && y <= z.y1);

/** Case praticable : ni sol bloqué, ni décor bloquant, ni personnage. */
export function caseLibre(c: Carte, t: Tuiles, x: number, y: number): boolean {
  if (x < 0 || y < 0 || x >= c.largeur || y >= c.hauteur) return false;
  if (c.sol[y][x] === '#') return false;
  const nom = c.legende[c.decor[y][x]];
  if (nom && t.bloquant.includes(nom)) return false;
  return !c.personnages.some((p) => p.x === x && p.y === y);
}
