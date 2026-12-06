// Mesure du temps d'image : node tests/monde/mesure.mjs  (390x844, CPU ralenti x4, personnage en marche).
import { chromium } from 'playwright';
import { createServer } from 'vite';
const srv = await createServer({ server: { port: 5198, strictPort: true, host: '127.0.0.1' }, logLevel: 'silent' });
await srv.listen();
const b = await chromium.launch();
for (const lum of ['masque', 'lumieres']) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const c = await p.context().newCDPSession(p);
  await c.send('Emulation.setCPUThrottlingRate', { rate: Number(process.argv[2] ?? 4) });
  await p.goto(`http://127.0.0.1:5198/?lum=${lum}`);
  await p.waitForFunction(() => window.__lumis?.pret, null, { timeout: 30000 });
  await p.evaluate(() => window.__lumis.allerA(22, 16));
  const r = await p.evaluate(() => new Promise((res) => {
    const d = []; let t0 = performance.now(); const fin = t0 + 4000;
    const f = (t) => { d.push(t - t0); t0 = t; t < fin ? requestAnimationFrame(f) : res(d); };
    requestAnimationFrame(f);
  }));
  r.shift(); r.sort((a, b) => a - b);
  const moy = r.reduce((a, b) => a + b, 0) / r.length;
  console.log(`${lum}: ${r.length} images, moyenne ${moy.toFixed(1)} ms, médiane ${r[r.length >> 1].toFixed(1)}, p95 ${r[Math.floor(r.length * 0.95)].toFixed(1)}, max ${r.at(-1).toFixed(1)}`);
  if (lum === 'masque') await p.screenshot({ path: 'tests/capture.png' });
  await p.close();
}
await b.close(); await srv.close();
