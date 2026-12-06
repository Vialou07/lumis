import { afterAll, beforeAll, expect, it } from 'vitest';
import { chromium, type Browser } from 'playwright';
import { createServer, type ViteDevServer } from 'vite';

let srv: ViteDevServer, nav: Browser, url: string;

beforeAll(async () => {
  srv = await createServer({ server: { port: 5199, strictPort: true, host: '127.0.0.1' }, logLevel: 'silent' });
  await srv.listen();
  url = 'http://127.0.0.1:5199/';
  nav = await chromium.launch();
}, 60000);
afterAll(async () => { await nav?.close(); await srv?.close(); });

it('toucher une case : le personnage y arrive, en contournant les murs', async () => {
  const p = await nav.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const erreurs: string[] = [];
  p.on('pageerror', (e) => erreurs.push(e.message));
  await p.goto(url);
  await p.waitForFunction(() => (window as any).__lumis?.pret, null, { timeout: 20000 });
  expect(await p.evaluate(() => (window as any).__lumis.tuile())).toEqual({ x: 2, y: 2 });
  // Cible : (2,6), de l'autre côté de la rangée de murs ; on la touche à l'écran, au pixel près, comme un doigt.
  const pos = await p.evaluate(() => {
    const cam = (window as any).__lumis.ecranDe(2, 6);
    const r = document.querySelector('canvas')!.getBoundingClientRect();
    return { x: r.left + cam.x * (r.width / 390), y: r.top + cam.y * (r.height / 844) };
  });
  await p.touchscreen.tap(pos.x, pos.y);
  await p.waitForFunction(() => { const l = (window as any).__lumis; const t = l.tuile(); return !l.enMarche() && t.x === 2 && t.y === 6; }, null, { timeout: 20000 });
  expect(erreurs).toEqual([]);
  await p.close();
}, 60000);
