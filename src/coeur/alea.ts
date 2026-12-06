/** Hasard semé (mulberry32) : même graine, même suite. Aucun Math.random dans le cœur. */
export interface Alea {
  /** nombre dans [0, 1) */
  suivant(): number;
  /** entier dans [min, max] inclus */
  entier(min: number, max: number): number;
  /** état à sauvegarder pour reprendre la suite */
  etat(): number;
}

export function creerAlea(graine: number): Alea {
  let s = graine >>> 0;
  const suivant = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    suivant,
    entier: (min, max) => min + Math.floor(suivant() * (max - min + 1)),
    etat: () => s,
  };
}
