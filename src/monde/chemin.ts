/** Recherche de chemin sur grille (4 directions), sans aucun affichage. Le monde l'utilise pour « un toucher = aller là ». */
export type Case = { x: number; y: number };

/** `libre(x, y)` dit si on peut marcher sur la case. Renvoie les cases à parcourir (sans la case de départ), ou null. */
export function trouverChemin(libre: (x: number, y: number) => boolean, depart: Case, arrivee: Case, largeur: number, hauteur: number): Case[] | null {
  const dans = (x: number, y: number) => x >= 0 && y >= 0 && x < largeur && y < hauteur;
  if (!dans(arrivee.x, arrivee.y) || !libre(arrivee.x, arrivee.y)) return null;
  if (depart.x === arrivee.x && depart.y === arrivee.y) return [];
  const cle = (x: number, y: number) => y * largeur + x;
  const vient = new Map<number, number>();
  vient.set(cle(depart.x, depart.y), -1);
  let front: Case[] = [depart];
  while (front.length) {
    const suite: Case[] = [];
    for (const c of front) {
      for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
        const x = c.x + dx, y = c.y + dy;
        if (!dans(x, y) || vient.has(cle(x, y)) || !libre(x, y)) continue;
        vient.set(cle(x, y), cle(c.x, c.y));
        if (x === arrivee.x && y === arrivee.y) {
          const chemin: Case[] = [];
          for (let k = cle(x, y); k !== cle(depart.x, depart.y); k = vient.get(k)!) chemin.unshift({ x: k % largeur, y: Math.floor(k / largeur) });
          return chemin;
        }
        suite.push({ x, y });
      }
    }
    front = suite;
  }
  return null;
}
