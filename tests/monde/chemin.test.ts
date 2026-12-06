import { describe, expect, it } from 'vitest';
import { trouverChemin } from '../../src/monde/chemin';

const grille = ['.....', '.###.', '.....'];
const libre = (x: number, y: number) => grille[y]?.[x] === '.';

describe('chemin', () => {
  it('contourne les murs', () => {
    const c = trouverChemin(libre, { x: 0, y: 1 }, { x: 4, y: 1 }, 5, 3)!;
    expect(c.at(-1)).toEqual({ x: 4, y: 1 });
    expect(c.every((k) => libre(k.x, k.y))).toBe(true);
    expect(c.length).toBe(6);
  });
  it('refuse un mur ou une case hors carte', () => {
    expect(trouverChemin(libre, { x: 0, y: 0 }, { x: 2, y: 1 }, 5, 3)).toBeNull();
    expect(trouverChemin(libre, { x: 0, y: 0 }, { x: 9, y: 9 }, 5, 3)).toBeNull();
  });
});
