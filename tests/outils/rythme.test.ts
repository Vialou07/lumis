import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { juger } from '../../outils/rythme';
const lire = (n: string) => JSON.parse(readFileSync(`tests/fixtures/rythme/${n}.json`, 'utf8'));
describe('rythme', () => {
  it('accepte un parcours vivant', () => expect(juger(lire('parcours-ok'))).toEqual([]));
  it('rejette un parcours ennuyeux', () => expect(juger(lire('parcours-ennuyeux')).length).toBe(3));
});
