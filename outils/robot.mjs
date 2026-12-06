// Robot joueur (squelette) : ouvre le jeu construit, touche le titre, touche une case, capture. Une ligne si tout va bien.
// Usage : node outils/robot.mjs [url] [sortie.png]   (sans url : lance vite preview lui-même ; dist/ doit exister)
import { spawn } from 'node:child_process';
import { lancer } from './navigateur.mjs';
const sortie = process.argv[3] ?? 'captures/robot.png';
let url = process.argv[2], srv;
if (!url) {
  srv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', '4175', '--strictPort'], { stdio: 'ignore' });
  url = 'http://localhost:4175/';
  await new Promise((r) => setTimeout(r, 3000));
}
let code = 0;
try {
  const b = await lancer();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true });
  const erreurs = []; p.on('pageerror', (e) => erreurs.push(e.message));
  await p.goto(url); await p.waitForSelector('[data-ecran=titre]', { timeout: 10000 });
  await p.touchscreen.tap(195, 400);
  await p.waitForSelector('.lm-barre button', { state: 'visible', timeout: 10000 });
  await p.waitForTimeout(800);
  await p.touchscreen.tap(250, 350);
  await p.waitForTimeout(1500);
  const pixels = await p.evaluate(() => { const c = document.querySelector('canvas'); return c ? [c.width, c.height] : null; });
  if (!pixels) throw new Error('aucun canvas');
  await p.screenshot({ path: sortie });
  await b.close();
  if (erreurs.length) throw new Error(erreurs[0]);
  console.log(`robot OK : titre, toucher, case touchée, capture ${sortie}`);
} catch (e) { console.log('robot ÉCHEC : ' + e.message.split('\n')[0]); code = 1; }
srv?.kill(); process.exit(code);
