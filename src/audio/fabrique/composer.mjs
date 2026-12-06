// Composition procédurale de boucles et de bruitages : tout est original, produit par ce script (aucune ressource externe).
// Rendu en mono, 44,1 kHz. Les boucles sont rendues en circulaire (les queues de notes bouclent) : le raccord est donc exact.
export const SR = 44100;

const MODES = {
  major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11], mixolydian: [0, 2, 4, 5, 7, 9, 10], phrygian: [0, 1, 3, 5, 7, 8, 10],
};
const RYTHMES = {
  P1: [[0, 4], [4, 2], [6, 2], [8, 4], [12, 4]], P2: [[0, 2], [2, 2], [4, 4], [8, 2], [10, 2], [12, 4]],
  P3: [[0, 6], [6, 2], [8, 4], [12, 2], [14, 2]], P4: [[0, 4], [4, 4], [8, 8]],
  P5: [[0, 2], [2, 2], [4, 2], [6, 2], [8, 2], [10, 2], [12, 2], [14, 2]], P6: [[2, 2], [4, 2], [6, 4], [10, 2], [12, 4]],
  P7: [[0, 8], [8, 8]], P8: [[0, 3], [3, 3], [6, 2], [8, 3], [11, 3], [14, 2]],
};
const BAT = { quatre: ['x...x...x...x...', '....x.......x...', 'x.x.x.x.x.x.x.x.'], leger: ['x.......x.......', '........x.......', '..x...x...x...x.'],
  rock: ['x.....x.x.......', '....x.......x...', 'x.x.x.x.x.x.x.x.'], dense: ['x..xx..xx.x.x..x', '....x.......x..x', 'xxxxxxxxxxxxxxxx'], kick: ['x.......x.......', '', ''] };

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);
const degMidi = (sp, d) => sp.root + MODES[sp.mode][((d % 7) + 7) % 7] + 12 * Math.floor(d / 7);

function nota(buf, debut, dur, freq, o) {
  const N = buf.length, { wave = 'pulse', duty = 0.5, vol = 0.3, att = 0.005, dec = 0.12, sus = 0.7, rel = 0.05, vib = 0 } = o;
  const total = dur + Math.round(rel * SR); let ph = 0;
  for (let i = 0; i < total; i++) {
    const t = i / SR; let env;
    if (i < att * SR) env = i / (att * SR); else if (t < att + dec) env = 1 - (1 - sus) * ((t - att) / dec); else env = sus;
    if (i >= dur) env = sus * (1 - (i - dur) / (rel * SR));
    ph += (freq * (1 + vib * 0.012 * Math.sin(2 * Math.PI * 5.5 * t))) / SR; ph -= Math.floor(ph);
    const s = wave === 'pulse' ? (ph < duty ? 1 : -1) : wave === 'tri' ? 4 * Math.abs(ph - 0.5) - 1 : Math.sin(2 * Math.PI * ph);
    buf[(debut + i) % N] += s * env * vol;
  }
}
function perc(buf, debut, type, vol, rand) {
  const N = buf.length;
  if (type === 'k') { let ph = 0; for (let i = 0; i < 0.16 * SR; i++) { const t = i / SR; ph += (45 + 110 * Math.exp(-t * 35)) / SR; buf[(debut + i) % N] += Math.sin(2 * Math.PI * ph) * Math.exp(-t * 22) * vol; } }
  if (type === 's') { let ph = 0; for (let i = 0; i < 0.16 * SR; i++) { const t = i / SR; ph += 190 / SR; buf[(debut + i) % N] += ((rand() * 2 - 1) * 0.8 + Math.sin(2 * Math.PI * ph) * 0.4) * Math.exp(-t * 26) * vol; } }
  if (type === 'h') { let p = 0; for (let i = 0; i < 0.05 * SR; i++) { const t = i / SR, n = rand() * 2 - 1; buf[(debut + i) % N] += (n - p) * 0.5 * Math.exp(-t * 90) * vol; p = n; } }
}
/** Écho circulaire : y[i] = x[i] + fb*y[i-d], résolu par itération (le raccord de boucle reste exact). */
function echoCirculaire(x, delaiS, fb) {
  const N = x.length, d = Math.round(delaiS * SR), y = Float32Array.from(x);
  for (let passe = 0; passe < 6; passe++) for (let i = 0; i < N; i++) y[i] = x[i] + fb * y[(i - d + N * 8) % N];
  return y;
}
function passeBas(x, hz) { const a = 1 - Math.exp(-2 * Math.PI * hz / SR), N = x.length; let y = x[N - 1];
  for (let k = 0; k < 2; k++) for (let i = 0; i < N; i++) { y += a * (x[i] - y); x[i] = y; } return x; }

/** Mélodie d'une mesure : suite de pas diatoniques relatifs à une note de l'accord, répétable sur un autre accord. */
function motif(r, pool, densite, tessiture) {
  const rythme = RYTHMES[pool[Math.floor(r() * pool.length)]];
  const pas = [Math.floor(r() * 3)]; // indice de la note d'accord de départ (fondamentale, tierce, quinte)
  const choix = [-2, -1, -1, 0, 1, 1, 2];
  for (let i = 1; i < rythme.length; i++) pas.push(choix[Math.floor(r() * choix.length)] * (r() < densite ? 1 : 0));
  return { rythme, pas, tessiture };
}
function jouerMotif(sp, buf, mes, accord, m, opt, prime) {
  const step = sp.step; let d = accord + 2 * m.pas[0] + 7 * (opt.octave ?? 1), i0 = 0;
  const [lo, hi] = m.tessiture;
  m.rythme.forEach(([debut, len], k) => {
    if (k > 0) d += m.pas[k];
    d = Math.max(lo, Math.min(hi, d));
    let dn = d;
    if (k === m.rythme.length - 1) { const ct = [accord, accord + 2, accord + 4].map((c) => c + 7 * Math.round((d - c) / 7)); dn = ct.reduce((a, b) => (Math.abs(b - d) < Math.abs(a - d) ? b : a)); if (prime) dn += 1; }
    nota(buf, mes * 16 * step + debut * step, Math.round(len * step * (opt.legato ?? 0.9)), mtof(degMidi(sp, dn)), opt);
  });
}

export function composer(sp) {
  const step = Math.round(60 / sp.bpm / 4 * SR), bars = sp.prog.length, N = step * 16 * bars + (sp.queue ? Math.round(sp.queue * SR) : 0);
  sp = { ...sp, step }; const r = rng(sp.seed);
  const lead = new Float32Array(N), arp = new Float32Array(N), pad = new Float32Array(N), bas = new Float32Array(N), bat = new Float32Array(N), couche = new Float32Array(N);
  // mélodie : A B A B' puis C D C D'
  const L = sp.lead, dens = L.densite ?? 0.8, tess = L.tessiture ?? [5, 13];
  const A = motif(r, L.rythmes, dens, tess), B = motif(r, L.rythmes, dens, tess), C = motif(r, L.rythmes, dens, tess), D = motif(r, L.rythmes, dens, tess);
  const suite = bars >= 8 ? [[A, 0], [B, 0], [A, 0], [B, 1], [C, 0], [D, 0], [C, 0], [D, 1]] : [[A, 0], [B, 0], [A, 0], [B, 1]];
  const rand = rng(sp.seed + 7);
  for (let b = 0; b < bars; b++) {
    const ch = sp.prog[b], [m, prime] = suite[b % suite.length];
    jouerMotif(sp, lead, b, ch, m, { wave: L.onde ?? 'pulse', duty: L.duty ?? 0.25, vol: L.vol ?? 0.25, vib: L.vib ?? 0.3, octave: L.octave ?? 1, att: L.att ?? 0.006, dec: L.dec ?? 0.1, sus: L.sus ?? 0.7, rel: L.rel ?? 0.06 }, prime);
    if (sp.pad) for (const k of [0, 2, 4]) nota(pad, b * 16 * step, 16 * step - step, mtof(degMidi(sp, ch + k) ), { wave: 'sine', vol: sp.pad, att: 0.18, dec: 0.1, sus: 1, rel: 0.25 });
    if (sp.basse) {
      const pat = sp.basse.pat.padEnd(16, '.');
      for (let s = 0; s < 16; s++) { const c = pat[s]; if (c === '.') continue;
        let len = 1; while (s + len < 16 && pat[s + len] === '.') len++; len = Math.min(len, sp.basse.maxLen ?? 4);
        const d = c === 'o' ? ch + 7 : c === '5' ? ch + 4 : ch;
        nota(bas, b * 16 * step + s * step, Math.round(len * step * 0.85), mtof(degMidi(sp, d) - 24), { wave: sp.basse.onde ?? 'tri', vol: sp.basse.vol ?? 0.34, att: 0.004, dec: 0.08, sus: 0.8, rel: 0.04 }); }
    }
    const A2 = sp.arp;
    if (A2) for (let s = 0, k = 0; s < 16; s += A2.chaque, k++) {
      const idx = A2.motif[k % A2.motif.length];
      nota(arp, b * 16 * step + s * step, Math.round(step * A2.chaque * 0.7), mtof(degMidi(sp, ch + 2 * idx + 7 * (A2.octave ?? 1))), { wave: 'pulse', duty: A2.duty ?? 0.125, vol: A2.vol ?? 0.08, att: 0.003, dec: 0.06, sus: 0.5, rel: 0.04 });
    }
    if (sp.couche) for (let s = 0, k = 0; s < 16; s += 2, k++) {
      const idx = [0, 1, 2, 1, 2, 1, 0, 2][k % 8];
      nota(couche, b * 16 * step + s * step, step * 2, mtof(degMidi(sp, ch + 2 * idx + 14)), { wave: 'sine', vol: 0.16, att: 0.003, dec: 0.2, sus: 0.0, rel: 0.2 });
    }
    if (sp.bat) { const [k, s2, h] = BAT[sp.bat.motif]; const v = sp.bat.vol ?? 1;
      for (let s = 0; s < 16; s++) { const t = b * 16 * step + s * step;
        if (k[s] === 'x') perc(bat, t, 'k', 0.5 * v, rand); if (s2[s] === 'x') perc(bat, t, 's', 0.28 * v, rand); if (h[s] === 'x') perc(bat, t, 'h', 0.1 * v, rand); } }
  }
  const mix = new Float32Array(N), cou = new Float32Array(N);
  const leadE = L.echo ? echoCirculaire(lead, L.echo[0] * 60 / sp.bpm, L.echo[1]) : lead;
  const arpE = sp.arp?.echo ? echoCirculaire(arp, sp.arp.echo[0] * 60 / sp.bpm, sp.arp.echo[1]) : arp;
  for (let i = 0; i < N; i++) mix[i] = leadE[i] + arpE[i] + pad[i] + bas[i] + bat[i];
  passeBas(mix, sp.tonalite ?? 9000);
  if (sp.couche) { cou.set(echoCirculaire(couche, 1.5 * 60 / sp.bpm, 0.5)); }
  return { echantillons: mix, couche: sp.couche ? cou : null, bpm: Math.round(60 / (step * 4 / SR)), duree: N / SR };
}

// ---- mesure et normalisation ----
export function rmsDb(x) { let s = 0; for (const v of x) s += v * v; return 20 * Math.log10(Math.sqrt(s / x.length) + 1e-12); }
export function picDb(x) { let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); return 20 * Math.log10(m + 1e-12); }
export function normaliser(x, cibleRms, ...autres) {
  let g = 10 ** ((cibleRms - rmsDb(x)) / 20);
  for (let k = 0; k < 4; k++) {
    const y = x.map((v) => Math.tanh(v * g * 1.1) / Math.tanh(1.1));
    const ecart = cibleRms - rmsDb(y); if (Math.abs(ecart) < 0.2) { autres.forEach((a) => a && a.forEach((v, i) => (a[i] = Math.tanh(v * g * 1.1) / Math.tanh(1.1)))); return y; }
    g *= 10 ** (ecart / 20);
  }
  const y = x.map((v) => Math.tanh(v * g * 1.1) / Math.tanh(1.1));
  autres.forEach((a) => a && a.forEach((v, i) => (a[i] = Math.tanh(v * g * 1.1) / Math.tanh(1.1)))); return y;
}

// ---- catalogue des candidates synthétisées ----
const L = (o) => ({ rythmes: ['P1', 'P2', 'P3'], ...o });
export const SYNTH = [
  { id: 'titre_a', sit: 'titre', titre: 'Lueur d accueil', root: 60, mode: 'lydian', bpm: 76, prog: [0, 4, 5, 3, 0, 4, 3, 4], seed: 11, pad: 0.06, tonalite: 6500,
    lead: L({ duty: 0.25, vol: 0.2, rythmes: ['P4', 'P3', 'P7'], echo: [0.75, 0.45], sus: 0.5 }), arp: { chaque: 2, motif: [0, 1, 2, 1], duty: 0.125, vol: 0.05, echo: [0.75, 0.4] }, basse: { pat: 'x.......x.......', vol: 0.3 } },
  { id: 'titre_b', sit: 'titre', titre: 'Boite a musique', root: 62, mode: 'dorian', bpm: 88, prog: [0, 3, 6, 4, 0, 3, 4, 0], seed: 23, pad: 0.05, tonalite: 7000,
    lead: L({ onde: 'sine', vol: 0.32, rythmes: ['P3', 'P4', 'P1'], dec: 0.45, sus: 0.02, rel: 0.3, echo: [0.5, 0.4], octave: 2, tessiture: [7, 16] }), basse: { pat: 'x.......x...5...', vol: 0.28 } },
  { id: 'titre_c', sit: 'titre', titre: 'Brume du soir', root: 57, mode: 'minor', bpm: 70, prog: [0, 5, 2, 6, 0, 5, 3, 4], seed: 37, pad: 0.07, tonalite: 5500,
    lead: L({ duty: 0.125, vol: 0.18, rythmes: ['P7', 'P4'], echo: [1, 0.5] }), arp: { chaque: 4, motif: [0, 1, 2, 1], duty: 0.25, vol: 0.05, octave: 1 }, bat: { motif: 'kick', vol: 0.5 }, basse: { pat: 'x...............', vol: 0.3 } },

  { id: 'village_a', sit: 'village', titre: 'Marche du village', root: 55, mode: 'major', bpm: 112, prog: [0, 3, 4, 0, 0, 3, 4, 0], seed: 41, tonalite: 8500, couche: true,
    lead: L({ duty: 0.5, vol: 0.22, rythmes: ['P1', 'P2', 'P6'] }), basse: { pat: 'x.x.o.x.x.x.o.5.', vol: 0.32 }, bat: { motif: 'leger' } },
  { id: 'village_b', sit: 'village', titre: 'Place du marche', root: 53, mode: 'major', bpm: 100, prog: [0, 4, 5, 3, 0, 4, 3, 0], seed: 53, tonalite: 8500, couche: true,
    lead: L({ duty: 0.25, vol: 0.24, rythmes: ['P2', 'P3', 'P6'] }), arp: { chaque: 2, motif: [0, 2, 1, 2], vol: 0.06, octave: 0 }, basse: { pat: 'x...x...x...x...', vol: 0.34 }, bat: { motif: 'leger', vol: 0.8 } },
  { id: 'village_c', sit: 'village', titre: 'Foyer et mandoline', root: 62, mode: 'mixolydian', bpm: 120, prog: [0, 6, 3, 0, 0, 6, 4, 0], seed: 67, tonalite: 8000, couche: true,
    lead: L({ duty: 0.125, vol: 0.24, rythmes: ['P8', 'P1', 'P6'], echo: [0.5, 0.3] }), basse: { pat: 'x.x.5.x.x.x.5.x.', vol: 0.32 }, bat: { motif: 'rock', vol: 0.7 } },

  { id: 'route_a', sit: 'route', titre: 'Sentier de matin', root: 57, mode: 'major', bpm: 124, prog: [0, 4, 5, 3, 0, 4, 5, 3], seed: 71, tonalite: 9000,
    lead: L({ duty: 0.25, vol: 0.22, rythmes: ['P1', 'P5', 'P2'] }), arp: { chaque: 2, motif: [0, 1, 2, 1], vol: 0.06, octave: 0 }, basse: { pat: 'x.x.o.x.x.x.o.x.', vol: 0.34 }, bat: { motif: 'quatre', vol: 0.7 } },
  { id: 'route_b', sit: 'route', titre: 'Vent dans les bles', root: 62, mode: 'major', bpm: 132, prog: [0, 3, 4, 4, 0, 3, 4, 0], seed: 83, tonalite: 9000,
    lead: L({ duty: 0.5, vol: 0.2, rythmes: ['P2', 'P8', 'P6'] }), basse: { pat: 'x.x.x.x.x.x.x.x.', vol: 0.32 }, bat: { motif: 'rock', vol: 0.7 } },
  { id: 'route_c', sit: 'route', titre: 'Chemin de crete', root: 52, mode: 'mixolydian', bpm: 116, prog: [0, 6, 0, 4, 0, 6, 3, 4], seed: 97, tonalite: 8500,
    lead: L({ duty: 0.125, vol: 0.22, rythmes: ['P3', 'P1', 'P6'], echo: [0.5, 0.35] }), arp: { chaque: 2, motif: [0, 2, 1, 2], vol: 0.05, octave: 1 }, basse: { pat: 'x...x.x.x...x.5.', vol: 0.34 }, bat: { motif: 'leger' } },

  { id: 'combat_a', sit: 'combat', titre: 'Premiere etincelle', root: 52, mode: 'minor', bpm: 156, prog: [0, 5, 6, 4, 0, 5, 6, 6], seed: 101, tonalite: 9500,
    lead: L({ duty: 0.25, vol: 0.24, rythmes: ['P5', 'P6', 'P2'], densite: 0.9 }), basse: { pat: 'x.x.x.x.x.x.x.x.', vol: 0.36 }, bat: { motif: 'quatre' } },
  { id: 'combat_b', sit: 'combat', titre: 'Course d ombres', root: 50, mode: 'minor', bpm: 168, prog: [0, 0, 5, 6, 0, 0, 3, 4], seed: 113, tonalite: 9500,
    lead: L({ duty: 0.125, vol: 0.24, rythmes: ['P5', 'P8', 'P6'] }), arp: { chaque: 1, motif: [0, 1, 2, 1], vol: 0.05, octave: 1 }, basse: { pat: 'x.xxx.xxx.xxx.x.', vol: 0.36, maxLen: 1 }, bat: { motif: 'dense', vol: 0.8 } },
  { id: 'combat_c', sit: 'combat', titre: 'Griffes et braises', root: 57, mode: 'phrygian', bpm: 150, prog: [0, 1, 0, 6, 0, 1, 6, 0], seed: 127, tonalite: 9500,
    lead: L({ duty: 0.5, vol: 0.22, rythmes: ['P6', 'P5', 'P1'] }), basse: { pat: 'x.x.o.x.x.x.o.x.', vol: 0.36 }, bat: { motif: 'rock' } },

  { id: 'chef_a', sit: 'chef', titre: 'Le gardien s eveille', root: 48, mode: 'minor', bpm: 140, prog: [0, 5, 3, 4, 0, 5, 6, 4], seed: 131, tonalite: 9000,
    lead: L({ duty: 0.125, vol: 0.26, rythmes: ['P8', 'P6', 'P5'], echo: [0.5, 0.35] }), arp: { chaque: 1, motif: [0, 2, 1, 2], vol: 0.05, octave: 1 }, basse: { pat: 'x.xxx.xxx.xxx.x.', vol: 0.38, maxLen: 1 }, bat: { motif: 'dense', vol: 0.9 } },
  { id: 'chef_b', sit: 'chef', titre: 'Trone de cendre', root: 54, mode: 'phrygian', bpm: 132, prog: [0, 1, 0, 1, 3, 1, 0, 6], seed: 149, tonalite: 8500,
    lead: L({ duty: 0.25, vol: 0.26, rythmes: ['P3', 'P8', 'P6'], echo: [0.75, 0.4] }), basse: { pat: 'x.x.x.x.x.x.x.x.', vol: 0.38 }, bat: { motif: 'quatre' } },
  { id: 'chef_c', sit: 'chef', titre: 'Tempete d acier', root: 59, mode: 'minor', bpm: 148, prog: [0, 6, 5, 6, 0, 6, 5, 4], seed: 163, tonalite: 9000,
    lead: L({ duty: 0.5, vol: 0.24, rythmes: ['P5', 'P2', 'P8'] }), arp: { chaque: 2, motif: [0, 1, 2, 1], vol: 0.06, octave: 1 }, basse: { pat: 'x.x.x.o.x.x.x.o.', vol: 0.38 }, bat: { motif: 'rock', vol: 0.9 } },

  { id: 'victoire_a', sit: 'victoire', titre: 'Fanfare claire', root: 60, mode: 'major', bpm: 132, prog: [0, 3, 4, 0], seed: 173, queue: 1.4, boucle: false, tonalite: 9500,
    lead: L({ duty: 0.5, vol: 0.28, rythmes: ['P1', 'P3'], densite: 0.5, tessiture: [7, 14] }), basse: { pat: 'x.x.x.x.x.x.x.x.', vol: 0.3 }, bat: { motif: 'rock', vol: 0.6 } },
  { id: 'victoire_b', sit: 'victoire', titre: 'Petit triomphe', root: 67, mode: 'major', bpm: 120, prog: [0, 4, 5, 0], seed: 181, queue: 1.4, boucle: false, tonalite: 9000,
    lead: L({ duty: 0.25, vol: 0.28, rythmes: ['P2', 'P6'], densite: 0.5, tessiture: [7, 14] }), arp: { chaque: 2, motif: [0, 1, 2, 1], vol: 0.07, octave: 1 }, basse: { pat: 'x...x...x...x...', vol: 0.3 } },

  { id: 'grotte_a', sit: 'grotte', titre: 'Gouttes dans le noir', root: 50, mode: 'minor', bpm: 64, prog: [0, 0, 5, 5, 3, 3, 4, 4], seed: 191, pad: 0.07, tonalite: 5000,
    lead: L({ duty: 0.125, vol: 0.16, rythmes: ['P4', 'P7'], densite: 0.5, echo: [1.5, 0.55], dec: 0.3, sus: 0.2 }), basse: { pat: 'x...............', vol: 0.28 } },
  { id: 'grotte_b', sit: 'grotte', titre: 'Cristaux endormis', root: 59, mode: 'phrygian', bpm: 58, prog: [0, 1, 0, 6, 0, 1, 6, 0], seed: 197, pad: 0.07, tonalite: 6000,
    lead: L({ onde: 'sine', vol: 0.3, rythmes: ['P4', 'P7'], dec: 0.5, sus: 0.0, rel: 0.4, echo: [1, 0.55], octave: 2, tessiture: [7, 16], densite: 0.6 }), basse: { pat: 'x.......x.......', vol: 0.26 } },
  { id: 'grotte_c', sit: 'grotte', titre: 'Eau profonde', root: 54, mode: 'minor', bpm: 72, prog: [0, 5, 0, 3, 0, 5, 3, 4], seed: 211, pad: 0.08, tonalite: 4800,
    lead: L({ duty: 0.25, vol: 0.14, rythmes: ['P7', 'P4'], echo: [1.5, 0.5] }), arp: { chaque: 4, motif: [0, 1, 2, 1], duty: 0.5, vol: 0.06, octave: 0, echo: [1, 0.5] }, basse: { pat: 'x...............', vol: 0.28 } },
];

// ---- bruitages synthétisés ----
function son(duree, fn) { const x = new Float32Array(Math.round(duree * SR)); for (let i = 0; i < x.length; i++) x[i] = fn(i / SR, i); return x; }
const onde = (ph, type) => { ph -= Math.floor(ph); return type === 'sq' ? (ph < 0.5 ? 1 : -1) : type === 'tri' ? 4 * Math.abs(ph - 0.5) - 1 : Math.sin(2 * Math.PI * ph); };
/** Suite de notes [freq, durée] ; glissando si freq est [a, b]. */
function suite(notes, type = 'sq', vol = 0.5, dec = 14) {
  const total = notes.reduce((a, n) => a + n[1], 0), x = new Float32Array(Math.round((total + 0.05) * SR)); let o = 0;
  for (const [f, d] of notes) { let ph = 0; const n = Math.round(d * SR);
    for (let i = 0; i < n; i++) { const t = i / SR, fr = Array.isArray(f) ? f[0] + (f[1] - f[0]) * (i / n) : f; ph += fr / SR; x[o + i] += onde(ph, type) * vol * Math.min(1, t * 400) * Math.exp(-t * dec / Math.max(d, 0.05) * 0.35) * Math.min(1, (n - i) / (0.01 * SR)); }
    o += n; }
  return x;
}
export function effetsSynth() {
  const r = rng(5);
  return [
    { id: 'tap', titre: 'Toucher un bouton', x: suite([[[880, 700], 0.05]], 'tri', 0.5) },
    { id: 'valider', titre: 'Valider', x: suite([[660, 0.06], [990, 0.12]], 'sq', 0.3) },
    { id: 'retour', titre: 'Retour', x: suite([[[660, 440], 0.1]], 'tri', 0.5) },
    { id: 'ouvrir', titre: 'Ouvrir un menu', x: suite([[[330, 880], 0.16]], 'tri', 0.5) },
    { id: 'fermer', titre: 'Fermer un menu', x: suite([[[880, 330], 0.14]], 'tri', 0.5) },
    { id: 'dialogue', titre: 'Page de dialogue', x: suite([[1200, 0.025], [900, 0.04]], 'sq', 0.18) },
    { id: 'erreur', titre: 'Action refusee', x: suite([[190, 0.09], [150, 0.14]], 'sq', 0.3) },
    { id: 'soin', titre: 'Soin', x: suite([[523, 0.07], [659, 0.07], [784, 0.07], [1046, 0.2]], 'sine', 0.5) },
    { id: 'capture', titre: 'Capture reussie', x: suite([[392, 0.09], [523, 0.09], [659, 0.09], [784, 0.09], [1046, 0.35]], 'sq', 0.28) },
    { id: 'niveau', titre: 'Niveau gagne', x: suite([[523, 0.08], [659, 0.08], [784, 0.08], [1046, 0.08], [784, 0.08], [1046, 0.4]], 'sq', 0.3) },
    { id: 'fanal', titre: 'Fanal rallume', x: (() => { const a = suite([[[220, 880], 0.7]], 'sine', 0.5), b = suite([[1318, 0.9]], 'sine', 0.25, 5); const n = new Float32Array(Math.max(a.length, b.length) + Math.round(0.4 * SR));
      a.forEach((v, i) => (n[i] += v)); b.forEach((v, i) => (n[i + Math.round(0.4 * SR)] += v)); return n; })() },
    { id: 'coup', titre: 'Coup recu', x: son(0.22, (t) => ((r() * 2 - 1) * 0.6 + onde(130 * Math.exp(-t * 8) * t * 6, 'sine') * 0.5) * Math.exp(-t * 20) * 0.9) },
  ];
}
