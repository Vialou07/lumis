import { describe, it, expect } from 'vitest';
import { creerDialogue, type Sequence } from '../../src/interface/dialogue';
import { readFileSync } from 'node:fs';

describe('dialogue', () => {
  const seq = JSON.parse(readFileSync('contenu/dialogues/02_choix_lumi.json', 'utf8')) as Sequence;
  it('remplace les marqueurs et suit un choix', () => {
    const d = creerDialogue(seq, { lumi_rouge: 'Braise' });
    d.suivant();
    const e = d.etat()!;
    expect(e.choix?.length).toBe(3);
    expect(e.choix![0].texte).toContain('rouge');
    const n = d.choisir(0)!;
    expect(n.ligne.texte).toContain('Braise');
  });
  it('passer termine', () => { const d = creerDialogue(seq); d.passer(); expect(d.etat()).toBeNull(); });
});
