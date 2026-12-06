import { afterAll, beforeAll, expect, it } from 'vitest';
import { chromium, type Browser } from 'playwright';
import { readFileSync } from 'node:fs';
import { createServer, type ViteDevServer } from 'vite';

const objets = JSON.parse(readFileSync('contenu/cartes/sous-bois/objets.json', 'utf8'));
const DEPART = objets.depart, VILLAGE = objets.etapes[0].atteint[1], CIBLE = { x: DEPART.x, y: DEPART.y - 4 };
let srv: ViteDevServer, nav: Browser, url: string;

beforeAll(async () => {
  srv = await createServer({ server: { port: 5199, strictPort: true, host: '127.0.0.1' }, logLevel: 'silent' });
  await srv.listen();
  url = 'http://127.0.0.1:5199/';
  nav = await chromium.launch();
}, 150000);
afterAll(async () => { await nav?.close(); await srv?.close(); });

it('toucher une case : le personnage y arrive, en contournant les murs', async () => {
  const p = await nav.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const erreurs: string[] = [];
  p.on('pageerror', (e) => erreurs.push(e.message));
  await p.goto(url);
  await p.waitForFunction(() => (window as any).__lumis?.pret, null, { timeout: 20000 });
  expect(await p.evaluate(() => (window as any).__lumis.tuile())).toEqual(DEPART);
  // Cible : quatre cases devant, visible à l'écran ; on la touche à l'écran, au pixel près, comme un doigt.
  const pos = await p.evaluate((c) => {
    const cam = (window as any).__lumis.ecranDe(c.x, c.y);
    const r = document.querySelector('canvas')!.getBoundingClientRect();
    return { x: r.left + cam.x * (r.width / 390), y: r.top + cam.y * (r.height / 844) };
  }, CIBLE);
  await p.touchscreen.tap(pos.x, pos.y);
  await p.waitForFunction((c) => { const l = (window as any).__lumis; const t = l.tuile(); return !l.enMarche() && t.x === c.x && t.y === c.y; }, CIBLE, { timeout: 40000 });
  // Puis, par le robot, jusqu'à l'entrée du village : le chemin guide de bout en bout.
  await p.evaluate((v) => (window as any).__lumis.allerA(v.x, v.y), VILLAGE);
  await p.waitForFunction((c) => { const l = (window as any).__lumis; const t = l.tuile(); return !l.enMarche() && t.x === c.x && t.y === c.y; }, VILLAGE, { timeout: 90000 });
  expect(erreurs).toEqual([]);
  await p.close();
}, 150000);
