/** Frise du rythme : événements horodatés d'un parcours, puis « du neuf toutes les 60 à 90 s ? » (QUALITE.md, étage 2b, ligne 4).
 *  Usage : tsx outils/rythme.ts [parcours.json]  (défaut tests/fixtures/rythme/parcours-ok.json ; code 1 si échec)
 *  Entrée : { duree, evenements: [{ t (secondes), type: action | nouveaute | combat, nom, fin? }] }. Frise écrite dans captures/rythme.txt.
 *  Squelette : les parcours viendront du robot joueur et du simulateur. */
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export interface Evenement { t: number; type: 'action' | 'nouveaute' | 'combat'; nom: string; fin?: number }
export interface Parcours { duree: number; evenements: Evenement[] }
export const LIMITES = { premiereAction: 10, ecartNouveaute: 90, combatSauvage: 45 };

export function juger(p: Parcours): string[] {
  const e: string[] = [];
  const ev = [...p.evenements].sort((a, b) => a.t - b.t);
  const premiere = ev.find((x) => x.type === 'action');
  if (!premiere || premiere.t > LIMITES.premiereAction) e.push(`première action à ${premiere?.t ?? 'jamais'} s (max ${LIMITES.premiereAction})`);
  const neuf = [0, ...ev.filter((x) => x.type === 'nouveaute').map((x) => x.t), p.duree];
  for (let i = 1; i < neuf.length; i++) {
    const ecart = neuf[i] - neuf[i - 1];
    if (ecart > LIMITES.ecartNouveaute) e.push(`rien de neuf de ${neuf[i - 1]} s à ${neuf[i]} s (${ecart} s, max ${LIMITES.ecartNouveaute})`);
  }
  for (const c of ev.filter((x) => x.type === 'combat' && x.fin !== undefined)) {
    if (c.fin! - c.t > LIMITES.combatSauvage) e.push(`combat « ${c.nom} » de ${c.fin! - c.t} s (max ${LIMITES.combatSauvage})`);
  }
  return e;
}

export function frise(p: Parcours, pas = 10): string {
  const n = Math.ceil(p.duree / pas), ligne = Array(n).fill('-');
  for (const x of p.evenements) ligne[Math.min(n - 1, Math.floor(x.t / pas))] = { action: 'a', nouveaute: 'N', combat: 'C' }[x.type];
  return `${ligne.join('')}  (1 signe = ${pas} s ; a action, N nouveauté, C combat)\n` + [...p.evenements].sort((a, b) => a.t - b.t).map((x) => `${String(x.t).padStart(5)} s  ${x.type}  ${x.nom}`).join('\n');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const f = resolve(process.argv[2] ?? 'tests/fixtures/rythme/parcours-ok.json');
  const p: Parcours = JSON.parse(readFileSync(f, 'utf8'));
  mkdirSync('captures', { recursive: true });
  writeFileSync('captures/rythme.txt', frise(p) + '\n');
  const e = juger(p);
  if (e.length) { console.log(`rythme ÉCHEC (${e.length}) : voir captures/rythme.txt`); console.log(e.join('\n')); process.exit(1); }
  console.log(`rythme OK : ${p.evenements.length} événements sur ${p.duree} s, du neuf au moins toutes les ${LIMITES.ecartNouveaute} s`);
}
