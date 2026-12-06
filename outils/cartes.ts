/** Compilateur de cartes texte vers JSON Tiled + preuve d'atteignabilité par étape de quête.
 *  Usage : tsx outils/cartes.ts [dossier-des-cartes]  (défaut contenu/cartes ; code 1 si échec ; une ligne si tout va bien)
 *  Carte = dossier : sol.txt (# mur, . sol, , herbe), decor.txt (o pilier, espace rien), objets.json, fiche.md.
 *  Une porte de couleur ferme sa case tant que l'étape ne l'ouvre pas ; `derriere` doit alors être inaccessible. */
import { readdirSync, readFileSync, existsSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { trouverChemin, type Case } from '../src/monde/chemin';

export interface Etape { id: string; ouvre: string[]; atteint?: Case[]; interdit?: Case[] }
export interface Porte { id: string; couleur: string; x: number; y: number; derriere: Case }
export interface Objets { depart: Case; portes: Porte[]; etapes: Etape[] }
export interface Compilee { id: string; tiled: unknown; atteignables: Record<string, number>; erreurs: string[] }

const GID_SOL: Record<string, number> = { '.': 1, ',': 2, '#': 3 };

export function compilerCarte(dossier: string, id: string): Compilee {
  const erreurs: string[] = [];
  const err = (m: string) => erreurs.push(`${id} : ${m}`);
  for (const f of ['fiche.md', 'sol.txt', 'decor.txt', 'objets.json']) if (!existsSync(join(dossier, f))) err(`${f} manquant`);
  if (erreurs.length) return { id, tiled: null, atteignables: {}, erreurs };
  const lignes = (f: string) => readFileSync(join(dossier, f), 'utf8').split(/\r?\n/).filter((l, i, a) => l.length || i < a.length - 1).filter((l) => l.length);
  const sol = lignes('sol.txt'), decor = lignes('decor.txt');
  const h = sol.length, w = sol[0]?.length ?? 0;
  if (!h || sol.some((l) => l.length !== w)) err('sol.txt : lignes de longueurs différentes');
  if (decor.length !== h || decor.some((l) => l.length !== w)) err('decor.txt : taille différente de sol.txt');
  let objets: Objets;
  try { objets = JSON.parse(readFileSync(join(dossier, 'objets.json'), 'utf8')); } catch (e) { err('objets.json illisible'); return { id, tiled: null, atteignables: {}, erreurs }; }
  for (const l of sol) for (const c of l) if (!(c in GID_SOL)) { err(`sol.txt : caractère inconnu « ${c} »`); break; }
  if (erreurs.length) return { id, tiled: null, atteignables: {}, erreurs };

  const mur = (x: number, y: number) => sol[y][x] === '#' || decor[y][x] === 'o';
  const porteEn = (x: number, y: number) => objets.portes.find((p) => p.x === x && p.y === y);
  const dans = (c: Case) => c.x >= 0 && c.y >= 0 && c.x < w && c.y < h;
  if (!dans(objets.depart) || mur(objets.depart.x, objets.depart.y)) err('départ invalide');
  for (const p of objets.portes) {
    if (!dans(p) || !dans(p.derriere)) err(`${p.id} : hors carte`);
    else if (sol[p.y][p.x] === '#') err(`${p.id} : posée dans un mur`);
  }
  if (erreurs.length) return { id, tiled: null, atteignables: {}, erreurs };

  const atteignables: Record<string, number> = {};
  for (const e of objets.etapes) {
    const libre = (x: number, y: number) => {
      if (mur(x, y)) return false;
      const p = porteEn(x, y);
      return !p || e.ouvre.includes(p.couleur);
    };
    const peut = (c: Case) => dans(c) && trouverChemin(libre, objets.depart, c, w, h) !== null;
    let n = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (libre(x, y) && peut({ x, y })) n++;
    atteignables[e.id] = n;
    for (const p of objets.portes) {
      if (!e.ouvre.includes(p.couleur) && peut(p.derriere)) err(`étape ${e.id} : ${p.id} (${p.couleur}) CONTOURNABLE, on atteint (${p.derriere.x},${p.derriere.y}) sans la clé`);
    }
    for (const c of e.atteint ?? []) if (!peut(c)) err(`étape ${e.id} : (${c.x},${c.y}) devrait être atteignable`);
    for (const c of e.interdit ?? []) if (peut(c)) err(`étape ${e.id} : (${c.x},${c.y}) ne devrait pas être atteignable`);
  }
  for (const p of objets.portes) {
    const ouverte = objets.etapes.some((e) => e.ouvre.includes(p.couleur));
    if (!ouverte) err(`${p.id} : aucune étape ne l'ouvre`);
  }

  const couche = (nom: string, rang: number, f: (x: number, y: number) => number) => ({
    id: rang, name: nom, type: 'tilelayer', width: w, height: h, x: 0, y: 0, opacity: 1, visible: true,
    data: Array.from({ length: w * h }, (_, i) => f(i % w, Math.floor(i / w))),
  });
  const tiled = {
    type: 'map', version: '1.10', tiledversion: '1.12.2', orientation: 'orthogonal', renderorder: 'right-down',
    width: w, height: h, tilewidth: 32, tileheight: 32, infinite: false, nextlayerid: 4, nextobjectid: 100,
    tilesets: [{ firstgid: 1, name: 'essai', tilewidth: 32, tileheight: 32, tilecount: 4, columns: 4, image: 'essai.png', imagewidth: 128, imageheight: 32 }],
    layers: [
      couche('sol', 1, (x, y) => GID_SOL[sol[y][x]]),
      couche('decor', 2, (x, y) => (decor[y][x] === 'o' ? 4 : 0)),
      { id: 3, name: 'objets', type: 'objectgroup', draworder: 'topdown', x: 0, y: 0, opacity: 1, visible: true,
        objects: [
          { id: 1, name: 'depart', type: 'depart', x: objets.depart.x * 32, y: objets.depart.y * 32, width: 32, height: 32 },
          ...objets.portes.map((p, i) => ({ id: 10 + i, name: p.id, type: 'porte', x: p.x * 32, y: p.y * 32, width: 32, height: 32, properties: [{ name: 'couleur', type: 'string', value: p.couleur }] })),
        ] },
    ],
  };
  return { id, tiled, atteignables, erreurs };
}

export function compilerTout(racine: string, sortie?: string): { cartes: number; erreurs: string[]; resume: string[] } {
  const erreurs: string[] = [], resume: string[] = [];
  const ids = existsSync(racine) ? readdirSync(racine).filter((n) => !n.startsWith('_') && statSync(join(racine, n)).isDirectory()) : [];
  for (const id of ids) {
    const r = compilerCarte(join(racine, id), id);
    erreurs.push(...r.erreurs);
    resume.push(`${id} ${Object.entries(r.atteignables).map(([k, v]) => `${k}=${v}`).join(' ')}`);
    if (sortie && r.tiled && !r.erreurs.length) { mkdirSync(sortie, { recursive: true }); writeFileSync(join(sortie, `${id}.json`), JSON.stringify(r.tiled)); }
  }
  return { cartes: ids.length, erreurs, resume };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const racine = resolve(process.argv[2] ?? 'contenu/cartes');
  const r = compilerTout(racine, process.argv[2] ? undefined : resolve('contenu/cartes/_compile'));
  if (r.erreurs.length) { console.log(`cartes ÉCHEC (${r.erreurs.length})`); console.log(r.erreurs.join('\n')); process.exit(1); }
  console.log(`cartes OK : ${r.cartes} carte(s) ; ${r.resume.join(' ; ')}`);
}
