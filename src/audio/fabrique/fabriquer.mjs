// Fabrique de l'audio : compose, décode les packs Kenney, normalise, encode (m4a + mp3), mesure, écrit catalogue, page d'écoute et crédits.
// Usage : node src/audio/fabrique/fabriquer.mjs   (Windows : encodage par le transcodeur système, mesure par Chromium de Playwright)
import { mkdirSync, writeFileSync, readFileSync, existsSync, copyFileSync, rmSync, readdirSync, statSync, mkdtempSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { SR, SYNTH, composer, effetsSynth, normaliser, rmsDb, picDb } from './composer.mjs';

const ICI = dirname(fileURLToPath(import.meta.url));
const RACINE = resolve(ICI, '../../..');
const DEPOT = [resolve(RACINE, '../../../ressources/_depot'), resolve(RACINE, 'ressources/_depot')].find(existsSync);
const TMP = mkdtempSync(join(tmpdir(), 'lumis-audio-'));
const CIBLE_RMS = -19; // dBFS, tous les morceaux
const DEBIT_CANDIDATE = 64000; // bit/s : les candidates sont à écouter, pas à livrer telles quelles
const DATE = '2026-12-06';
const sortie = {
  pistes: join(RACINE, 'public/ecoute/pistes'), effetsPage: join(RACINE, 'public/ecoute/pistes/effets'),
  musique: join(RACINE, 'ressources/audio/musique'), effets: join(RACINE, 'ressources/audio/effets'), contenu: join(RACINE, 'contenu/musique'),
};
for (const d of Object.values(sortie)) mkdirSync(d, { recursive: true });
const SITUATIONS = [['titre', 'Ecran titre'], ['village', 'Village'], ['route', 'Route'], ['combat', 'Combat'], ['chef', 'Combat de chef'], ['victoire', 'Victoire'], ['grotte', 'Grotte']];

function ecrireWav(chemin, x) {
  const b = Buffer.alloc(44 + x.length * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + x.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(x.length * 2, 40);
  for (let i = 0; i < x.length; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i])) * 32767), 44 + i * 2);
  writeFileSync(chemin, b);
}
function encoder(id, x, qualite, debit = 0) {
  const wav = join(TMP, id + '.wav'); ecrireWav(wav, x);
  const r = spawnSync('powershell', ['-NoProfile', '-File', join(ICI, 'encoder.ps1'), wav, join(TMP, id), qualite, String(debit)], { encoding: 'utf8' });
  if (r.status !== 0 || !existsSync(join(TMP, id + '.m4a')) || !statSync(join(TMP, id + '.m4a')).size || !statSync(join(TMP, id + '.mp3')).size) throw new Error(`encodage ${id} : ${r.stdout}${r.stderr}`);
}
const premier = (x, seuil) => { for (let i = 0; i < x.length; i++) if (Math.abs(x[i]) > seuil) return i; return x.length; };
function silenceMax(x) { // plus longue durée (s) sous -60 dBFS en fenêtres de 20 ms
  const f = Math.round(0.02 * SR); let cur = 0, max = 0;
  for (let i = 0; i + f <= x.length; i += f) { let s = 0; for (let k = 0; k < f; k++) s += x[i + k] ** 2; if (10 * Math.log10(s / f + 1e-14) < -60) { cur++; max = Math.max(max, cur); } else cur = 0; }
  return +(max * 0.02).toFixed(2);
}
function raccord(x) { let m = 0; for (let i = 1; i < x.length; i++) m += Math.abs(x[i] - x[i - 1]); m /= x.length - 1; return +(Math.abs(x[0] - x[x.length - 1]) / (m + 1e-9)).toFixed(2); }

// ---- Chromium : décodage (ogg, m4a, mp3) ----
const nav = await chromium.launch(); const page = await nav.newPage(); await page.goto('about:blank');
async function decoder(octets) {
  const r = await page.evaluate(async (b64) => {
    const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const buf = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(bin.buffer);
    const d = new Float32Array(buf.length); for (let c = 0; c < buf.numberOfChannels; c++) { const ch = buf.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] += ch[i] / buf.numberOfChannels; }
    let s = ''; const u = new Uint8Array(d.buffer); for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s);
  }, Buffer.from(octets).toString('base64'));
  const b = Buffer.from(r, 'base64'); return new Float32Array(b.buffer, b.byteOffset, b.length / 4).slice();
}

// ---- Packs Kenney (CC0) ----
const PACKS = { jingles: join(DEPOT, 'kenney_music-jingles.zip'), rpg: join(DEPOT, 'kenney_rpg-audio.zip') };
const hash = (f) => createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 12);
for (const [k, z] of Object.entries(PACKS)) { mkdirSync(join(TMP, k)); const r = spawnSync('C:/Windows/System32/tar.exe', ['-xf', z, '-C', join(TMP, k)]); if (r.status) throw new Error('extraction ' + z); }
const jingle = async (sous, nom) => decoder(readFileSync(join(TMP, 'jingles/Audio', sous, nom + '.ogg')));
const rpg = async (nom) => decoder(readFileSync(join(TMP, 'rpg/Audio', nom + '.ogg')));
function rogner(x) { const a = premier(x, 0.004); let b = x.length; while (b > a && Math.abs(x[b - 1]) < 0.003) b--; const y = x.slice(a, Math.min(x.length, b + Math.round(0.02 * SR))); for (let i = 0; i < Math.min(y.length, 441); i++) y[y.length - 1 - i] *= i / 441; return y; }

const candidates = []; // catalogue musique
const credits = [];
const ligneCredit = (id, qui, ou, lic, note) => credits.push(`| \`${id}\` | ${qui} | ${ou} | ${lic} | ${DATE} | ${note} |`);

// 1. musiques synthétisées
for (const sp of SYNTH) {
  const r = composer(sp); const x = normaliser(r.echantillons, CIBLE_RMS, r.couche);
  candidates.push({ id: sp.id, situation: sp.sit, titre: sp.titre, bpm: r.bpm, boucle: sp.boucle !== false, x, couche: r.couche, origine: 'synthese', raccord: raccord(x) });
}
// 2. jingles de victoire (Kenney) : les deux dont la durée est la plus proche de 4 s
{
  const noms = []; for (const [dossier, pref] of [['8-Bit jingles', 'jingles_NES'], ['Sax jingles', 'jingles_SAX'], ['Pizzicato jingles', 'jingles_PIZZI'], ['Steel jingles', 'jingles_STEEL']]) for (let i = 0; i <= 16; i++) noms.push([dossier, pref + String(i).padStart(2, '0')]);
  const vus = [];
  for (const [d, n] of noms.filter(([d]) => d === '8-Bit jingles')) { const x = rogner(await jingle(d, n)); vus.push({ d, n, x, dur: x.length / SR }); }
  vus.sort((a, b) => Math.abs(a.dur - 4) - Math.abs(b.dur - 4));
  const pris = []; for (const v of vus) { if (pris.every((p) => Math.abs(p.dur - v.dur) > 0.4)) pris.push(v); if (pris.length === 2) break; }
  pris.forEach((v, i) => {
    const id = 'victoire_' + 'cd'[i]; const x = normaliser(v.x, CIBLE_RMS);
    candidates.push({ id, situation: 'victoire', titre: `Jingle 8 bits ${v.n.slice(-2)}`, bpm: null, boucle: false, x, couche: null, origine: 'kenney', raccord: 0 });
    ligneCredit(id, 'Kenney Vleugels (Kenney.nl)', 'https://kenney.nl/assets/music-jingles', 'CC0 1.0', `extrait de ${v.n}.ogg (pack Music Jingles, zip sha256 ${hash(PACKS.jingles)}), rogne et normalise`);
  });
}
// 2b. musiques composées de l'extrait Ninja Adventure (CC0 déclaré sur la page itch.io de l'auteur)
{
  const dir = [resolve(RACINE, '../../../ressources/_depot/ninja-adventure-github/audio/music'), resolve(RACINE, 'ressources/_depot/ninja-adventure-github/audio/music')].find(existsSync);
  const tempo = (x) => { // estimation du tempo par autocorrélation de l'enveloppe d'énergie (fenêtres de 10 ms, 60 à 180 bpm)
    const f = Math.round(0.01 * SR), n = Math.floor(x.length / f), e = new Float32Array(n);
    for (let i = 0; i < n; i++) { let s = 0; for (let k = 0; k < f; k++) s += x[i * f + k] ** 2; e[i] = Math.sqrt(s / f); }
    const o = new Float32Array(n); for (let i = 1; i < n; i++) o[i] = Math.max(0, e[i] - e[i - 1]);
    let best = 0, bl = 0; for (let l = 33; l <= 100; l++) { let s = 0; for (let i = l; i < n; i++) s += o[i] * o[i - l]; if (s > best) { best = s; bl = l; } }
    return Math.round(6000 / bl);
  };
  const NINJA = [['theme_dream', 'titre_d', 'titre', 'Reve (Ninja Adventure)'], ['theme_lost_village', 'village_d', 'village', 'Village perdu (Ninja Adventure)'],
    ['theme_plain', 'route_d', 'route', 'Plaine (Ninja Adventure)'], ['theme_swamp', 'grotte_d', 'grotte', 'Marais (Ninja Adventure)']];
  for (const [f, id, sit, titre] of NINJA) {
    const brut = readFileSync(join(dir, f + '.ogg')); const x = normaliser(await decoder(brut), CIBLE_RMS);
    candidates.push({ id, situation: sit, titre, bpm: tempo(x), boucle: true, x, couche: null, origine: 'ninja', raccord: raccord(x) });
    ligneCredit(id, 'Pixel-boy et AAA (Ninja Adventure)', 'https://pixel-boy.itch.io/ninja-adventure-asset-pack', 'CC0 (déclarée sur la page itch.io ; aucun fichier de licence dans le dépôt)', `extrait de ${f}.ogg (https://github.com/pixel-boy/NinjaAdventure, commit 6ac7823, sha256 ${createHash('sha256').update(brut).digest('hex').slice(0, 12)}), decode, niveau ramene a -19 dBFS, recode en m4a et mp3`);
  }
}
// 3. bruitages
const effets = [];
const normSfx = (x) => { const a = premier(x, 0.004); const y = x.slice(a); let s = 0, n = 0; for (const v of y) if (Math.abs(v) > 0.01) { s += v * v; n++; }
  const rms = 10 * Math.log10(s / Math.max(n, 1) + 1e-12), pic = picDb(y); const g = 10 ** (Math.min(-18 - rms, -2 - pic) / 20); return y.map((v) => v * g); };
for (const e of effetsSynth()) effets.push({ id: e.id, titre: e.titre, x: normSfx(e.x), origine: 'synthese' });
const KENNEY = [['pas', 'Pas', 'footstep02'], ['porte', 'Porte qui s ouvre', 'doorOpen_1'], ['porte_fermee', 'Porte qui se ferme', 'doorClose_1'], ['livre', 'Ouvrir un livre', 'bookOpen'],
  ['page', 'Tourner une page', 'bookFlip2'], ['objet', 'Objet ramasse', 'handleCoins'], ['equiper', 'Equiper', 'clothBelt'], ['taille', 'Coup tranchant', 'chop']];
for (const [id, titre, f] of KENNEY) {
  effets.push({ id, titre, x: normSfx(rogner(await rpg(f))), origine: 'kenney' });
  ligneCredit(id, 'Kenney Vleugels (Kenney.nl)', 'https://kenney.nl/assets/rpg-audio', 'CC0 1.0', `extrait de ${f}.ogg (pack RPG Audio, zip sha256 ${hash(PACKS.rpg)}), rogne et normalise`);
}

// 4. encodage + mesures sur les fichiers encodés
const octets = (id, f) => statSync(join(TMP, `${id}.${f}`)).size;
async function mesurer(id, x) {
  const res = {}; const a0 = premier(x, 0.01);
  for (const f of ['m4a', 'mp3']) {
    const d = await decoder(readFileSync(join(TMP, `${id}.${f}`)));
    res[f] = { octets: octets(id, f), decalageMs: Math.round((premier(d, 0.01) - a0) / SR * 1000), dureeS: +(d.length / SR).toFixed(3), rmsDb: +rmsDb(d).toFixed(1) };
  }
  return res;
}
for (const c of candidates) {
  encoder(c.id, c.x, 'Low', DEBIT_CANDIDATE); if (c.couche) encoder(c.id + '_couche', c.couche, 'Low', DEBIT_CANDIDATE);
  c.formats = await mesurer(c.id, c.x);
}
for (const e of effets) { encoder('fx_' + e.id, e.x, 'Medium'); e.formats = await mesurer('fx_' + e.id, e.x); }

// 5. choix (défaut : première candidate de chaque situation) et copies
const fichierChoix = join(sortie.contenu, 'choix.json');
const choix = existsSync(fichierChoix) ? JSON.parse(readFileSync(fichierChoix, 'utf8')) : {};
for (const [s] of SITUATIONS) if (!choix[s] || !candidates.some((c) => c.id === choix[s])) choix[s] = candidates.find((c) => c.situation === s).id;
writeFileSync(fichierChoix, JSON.stringify(choix, null, 2) + '\n');
for (const d of [sortie.pistes, sortie.musique, sortie.effets, sortie.effetsPage]) for (const f of readdirSync(d)) if (/\.(m4a|mp3)$/.test(f)) rmSync(join(d, f));
const garder = new Set(Object.values(choix));
for (const c of candidates) for (const suf of c.couche ? ['', '_couche'] : ['']) for (const f of ['m4a', 'mp3']) {
  if (f === 'm4a') copyFileSync(join(TMP, `${c.id}${suf}.${f}`), join(sortie.pistes, `${c.id}${suf}.${f}`)); // page d'écoute : m4a seul (poids) ; le mp3 n'est livré que pour les morceaux retenus
  if (garder.has(c.id)) copyFileSync(join(TMP, `${c.id}${suf}.${f}`), join(sortie.musique, `${c.id}${suf}.${f}`));
}
for (const e of effets) for (const f of ['m4a', 'mp3']) { copyFileSync(join(TMP, `fx_${e.id}.${f}`), join(sortie.effets, `${e.id}.${f}`)); copyFileSync(join(TMP, `fx_${e.id}.${f}`), join(sortie.effetsPage, `${e.id}.${f}`)); }

// 6. catalogues
const catalogue = candidates.map((c) => ({ id: c.id, situation: c.situation, titre: c.titre, bpm: c.bpm, boucle: c.boucle, dureeS: +(c.x.length / SR).toFixed(2), rmsDb: +rmsDb(c.x).toFixed(1), picDb: +picDb(c.x).toFixed(1),
  raccord: c.raccord, silenceMaxS: silenceMax(c.x), couche: !!c.couche, origine: c.origine, formats: c.formats }));
const cat = catalogue.map((c) => ({ ...c })); // contenu/musique/candidates.json
writeFileSync(join(sortie.contenu, 'candidates.json'), JSON.stringify(cat, null, 1) + '\n');
const cata = effets.map((e) => ({ id: e.id, titre: e.titre, dureeS: +(e.x.length / SR).toFixed(2), picDb: +picDb(e.x).toFixed(1), origine: e.origine, formats: e.formats }));
writeFileSync(join(sortie.contenu, 'effets.json'), JSON.stringify(cata, null, 1) + '\n');
writeFileSync(join(sortie.pistes, 'liste.json'), JSON.stringify({ genere: DATE, situations: SITUATIONS.map(([id, libelle]) => ({ id, libelle, candidates: catalogue.filter((c) => c.situation === id) })), effets: cata }, null, 1) + '\n');

// 7. crédits (section balisée, le reste du fichier appartient aux autres)
for (const c of catalogue.filter((c) => c.origine === 'synthese')) ligneCredit(c.id + (c.couche ? ' (+ _couche)' : ''), 'Lumis (composition procédurale)', 'src/audio/fabrique/composer.mjs', 'original, propriété du projet', 'aucune ressource externe');
for (const e of cata.filter((e) => e.origine === 'synthese')) ligneCredit(e.id, 'Lumis (synthèse procédurale)', 'src/audio/fabrique/composer.mjs', 'original, propriété du projet', 'aucune ressource externe');
const section = ['<!-- audio:debut -->', '## Audio (généré par src/audio/fabrique/fabriquer.mjs, ne pas éditer à la main)', '',
  'Chaque identifiant existe en .m4a et en .mp3 (encodage par le transcodeur Windows). Aucune licence non commerciale.', '',
  '| Fichier (m4a + mp3) | Auteur | Adresse | Licence | Date | Note |', '|---|---|---|---|---|---|', ...credits, '<!-- audio:fin -->'].join('\n');
const fc = join(RACINE, 'ressources/CREDITS.md'); let texte = existsSync(fc) ? readFileSync(fc, 'utf8') : '# Crédits des ressources\n\nAucune ressource sans licence notée ici.\n\n';
texte = /<!-- audio:debut -->[\s\S]*<!-- audio:fin -->/.test(texte) ? texte.replace(/<!-- audio:debut -->[\s\S]*<!-- audio:fin -->/, () => section) : texte.trimEnd() + '\n\n' + section + '\n';
writeFileSync(fc, texte);

await nav.close(); rmSync(TMP, { recursive: true, force: true });
const taille = (d) => readdirSync(d).reduce((a, f) => a + (statSync(join(d, f)).isFile() ? statSync(join(d, f)).size : 0), 0);
console.log(`fabrique OK : ${catalogue.length} morceaux, ${cata.length} bruitages ; pistes ${(taille(sortie.pistes) / 1e6).toFixed(1)} Mo, retenus ${(taille(sortie.musique) / 1e6).toFixed(1)} Mo`);
