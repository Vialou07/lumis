// Prises de vue de la carte à quelques endroits : node tests/monde/vues.mjs  -> captures/monde_<n>.png
import { chromium } from 'playwright';
import { createServer } from 'vite';
const srv = await createServer({ server: { port: 5197, strictPort: true, host: '127.0.0.1' }, logLevel: 'silent' });
await srv.listen();
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await p.goto('http://127.0.0.1:5197/');
await p.waitForFunction(() => window.__lumis?.pret, null, { timeout: 30000 });
await p.addStyleTag({ content: '[data-ecran],.lm-barre,.lm-dialogue,#interface,body>div:not(#jeu){display:none!important}' });
const etapes = [[10, 30, 'depart'], [7, 24, 'coude'], [12, 18, 'lanterne'], [8, 9, 'village']];
let n = 0;
for (const [x, y] of etapes) {
  await p.evaluate(([a, c]) => window.__lumis.allerA(a, c), [x, y]);
  await p.waitForFunction(() => !window.__lumis.enMarche(), null, { timeout: 60000 });
  await p.waitForTimeout(700);
  await p.screenshot({ path: `captures/monde_${++n}.png` });
}
await b.close(); await srv.close();
