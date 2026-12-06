import { describe, it, expect } from 'vitest';
import { Lecteur, type Dependances } from '../../src/audio/lecteur';
import { brancher } from '../../src/audio/branchement';
import choixJson from '../../contenu/musique/choix.json';
import candidates from '../../contenu/musique/candidates.json';
import effets from '../../contenu/musique/effets.json';
import { existsSync } from 'node:fs';

function faux() {
  const j = { contextes: 0, sources: [] as { buffer: any; loop: boolean; demarre: boolean }[], charges: [] as string[] };
  const param = () => ({ value: 1, cancelScheduledValues() {}, setValueAtTime(v: number) { this.value = v; }, linearRampToValueAtTime(v: number) { this.value = v; } });
  const dep: Dependances = {
    creerContexte: () => { j.contextes++; return {
      state: 'suspended', currentTime: 0, destination: {}, resume: async () => {}, suspend: async () => {},
      createGain: () => ({ gain: param(), connect() {}, disconnect() {} }),
      createBufferSource: () => { const s: any = { buffer: null, loop: false, loopStart: 0, loopEnd: 0, onended: null, connect() {}, disconnect() {}, stop() {}, start() { s.demarre = true; } }; j.sources.push(s); return s; },
      decodeAudioData: async () => ({ duration: 10 }),
    } as any; },
    charger: async (nom) => { j.charges.push(nom); return new ArrayBuffer(4); },
    format: 'm4a', meta: (id) => (candidates as any[]).find((c) => c.id === id), choix: () => choixJson as any,
  };
  return { j, dep };
}
const attendre = () => new Promise((r) => setTimeout(r, 5));

describe('audio : déblocage au premier toucher', () => {
  it('ne crée aucun contexte et ne joue rien avant premier-toucher, puis démarre la musique après', async () => {
    const { j, dep } = faux(); const l = new Lecteur(dep);
    const fen = new EventTarget(), doc: any = new EventTarget(); doc.closest = () => doc; doc.dataset = {};
    brancher(l, fen, doc); l.situation('village');
    doc.dispatchEvent(new Event('pointerdown')); l.effet('tap');
    fen.dispatchEvent(new CustomEvent('lumis-musique', { detail: 'combat' }));
    await attendre();
    expect(j.contextes).toBe(0); expect(j.sources.length).toBe(0); expect(j.charges.length).toBe(0); expect(l.actif).toBe(false);
    fen.dispatchEvent(new CustomEvent('premier-toucher')); await attendre();
    expect(j.contextes).toBe(1); expect(l.actif).toBe(true);
    expect(j.sources.some((s) => s.demarre && s.loop)).toBe(true);
    expect(j.charges).toContain('musique/' + (choixJson as any).combat); // la dernière situation demandée est celle qui joue
  });
  it('un bouton touché après le déblocage fait un son, data-son="aucun" se tait', async () => {
    const { dep } = faux(); const l = new Lecteur(dep);
    const fen = new EventTarget(), doc: any = new EventTarget(); doc.closest = () => doc; doc.dataset = {};
    brancher(l, fen, doc); fen.dispatchEvent(new CustomEvent('premier-toucher')); await attendre();
    const avant = l.journal.length;
    doc.dispatchEvent(new Event('pointerdown')); expect(l.journal.length).toBe(avant + 1); expect(l.journal.at(-1)).toBe('tap');
    doc.dataset = { son: 'aucun' }; doc.dispatchEvent(new Event('pointerdown')); expect(l.journal.length).toBe(avant + 1);
  });
  it('les couches se règlent sans erreur et se retiennent', async () => {
    const { dep } = faux(); const l = new Lecteur(dep); l.situation('village'); l.debloquer(); await attendre();
    l.couche('fanal-1', true); expect(l.couchesActives).toEqual(['fanal-1']); l.couche('fanal-1', false); expect(l.couchesActives).toEqual([]);
  });
});

describe('audio : catalogue', () => {
  it('chaque situation a un morceau retenu, présent en m4a et en mp3, jamais d ogg', () => {
    for (const s of ['titre', 'village', 'route', 'combat', 'chef', 'victoire', 'grotte']) {
      const id = (choixJson as any)[s]; expect(id, s).toBeTruthy();
      for (const f of ['m4a', 'mp3']) expect(existsSync(`ressources/audio/musique/${id}.${f}`), `${id}.${f}`).toBe(true);
    }
    for (const e of effets as any[]) for (const f of ['m4a', 'mp3']) expect(existsSync(`ressources/audio/effets/${e.id}.${f}`), e.id).toBe(true);
  });
  it('volumes égalisés (écart de niveau moyen sous 1 dB) et pas de silence de plus de 3 s', () => {
    const r = (candidates as any[]).map((c) => c.rmsDb); expect(Math.max(...r) - Math.min(...r)).toBeLessThan(1);
    for (const c of candidates as any[]) expect(c.silenceMaxS, c.id).toBeLessThan(3);
  });
});
