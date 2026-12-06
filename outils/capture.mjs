// Capture en taille de téléphone : node outils/capture.mjs [url] [sortie.png]. Lance vite preview lui-même si pas d'url.
import { lancer } from './navigateur.mjs';
import { spawn } from 'node:child_process';
const sortie = process.argv[3] ?? 'tests/capture.png';
let url = process.argv[2], srv;
if (!url) {
  srv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', '4173', '--strictPort'], { stdio: 'ignore' });
  url = 'http://localhost:4173/';
  await new Promise((r) => setTimeout(r, 3000));
}
let code = 0;
try {
  const b = await lancer();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true });
  const erreurs = [];
  p.on('pageerror', (e) => erreurs.push(e.message));
  await p.goto(url); await p.waitForSelector('canvas', { timeout: 10000 }); await p.waitForTimeout(500);
  await p.screenshot({ path: sortie }); await b.close();
  if (erreurs.length) { console.log('capture ÉCHEC : ' + erreurs[0]); code = 1; } else console.log(`capture OK : ${sortie}`);
} catch (e) { console.log('capture ÉCHEC : ' + e.message.split('\n')[0]); code = 1; }
if (srv) { srv.kill(); }
process.exit(code);
