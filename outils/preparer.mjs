// Prépare une copie de travail git neuve : dépendances, puis étages 0 et 2. Une ligne si tout va bien.
// Usage : npm run preparer   (idempotent ; npm ci si package-lock.json existe)
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const run = (c) => spawnSync(c, { shell: true, encoding: 'utf8' });
const lock = existsSync('package-lock.json');
let r = run(lock ? 'npm ci --no-audit --no-fund' : 'npm install --no-audit --no-fund');
if (r.status !== 0) { console.log('preparer ÉCHEC : installation'); console.log((r.stdout + r.stderr).split('\n').slice(-15).join('\n')); process.exit(1); }
for (const c of ['npm run verif --silent', 'npm test --silent']) {
  r = run(c);
  if (r.status !== 0) { console.log(`preparer ÉCHEC : ${c}`); console.log((r.stdout + r.stderr).split('\n').slice(-15).join('\n')); process.exit(1); }
}
console.log('preparer OK : dépendances installées, verif et test verts');
