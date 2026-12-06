// Parcours Playwright : node tests/interface/parcours.mjs (lance vite preview, touche le titre puis chaque bouton, captures).
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
const srv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', '4174', '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 3000));
let code = 0;
try {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true });
  const erreurs = []; p.on('pageerror', (e) => erreurs.push(e.message));
  await p.goto('http://localhost:4174/'); await p.waitForSelector('[data-ecran=titre]');
  await p.screenshot({ path: 'tests/interface/capture-titre.png' });
  await p.evaluate(() => { window.__t = 0; addEventListener('premier-toucher', () => window.__t++); });
  const t0 = Date.now();
  await p.touchscreen.tap(195, 400);
  await p.waitForSelector('.lm-barre button', { state: 'visible' });
  const delai = Date.now() - t0;
  if (await p.evaluate(() => window.__t) !== 1) throw new Error('premier-toucher non émis');
  await p.screenshot({ path: 'tests/interface/capture-jeu.png' });
  const noms = await p.$$eval('.lm-barre button', (bs) => bs.map((x) => { const r = x.getBoundingClientRect(); return [x.textContent, r.height, r.width, r.bottom]; }));
  if (noms.length !== 5) throw new Error('5 boutons attendus');
  for (const [n, h, w, bas] of noms) if (h < 44 || w < 44 || bas < 844 * 0.66) throw new Error('bouton hors norme ' + n);
  for (let i = 0; i < 5; i++) {
    await p.tap(`.lm-barre button:nth-child(${i + 1})`);
    if (!(await p.isVisible('.lm-panneau'))) throw new Error('panneau fermé ' + i);
    if (!(await p.isVisible('.lm-barre')) || !(await p.isVisible('.lm-objectif'))) throw new Error('barre ou objectif perdus');
    if (i === 4) { const t = await p.textContent('.lm-panneau'); if (!t.includes('dev')) throw new Error('version absente'); await p.screenshot({ path: 'tests/interface/capture-menu.png' }); }
  }
  await p.tap('.lm-barre button:nth-child(5)');
  for (let k = 0; k < 6 && await p.isVisible('.lm-dialogue'); k++) await p.tap('.lm-dialogue [data-action=suivant]');
  if (await p.isVisible('.lm-dialogue')) throw new Error('dialogue non terminé');
  await b.close();
  if (erreurs.length) throw new Error(erreurs[0]);
  console.log(`parcours OK (titre vers jeu ${delai} ms)`);
} catch (e) { console.log('parcours ÉCHEC : ' + e.message); code = 1; }
srv.kill(); process.exit(code);
