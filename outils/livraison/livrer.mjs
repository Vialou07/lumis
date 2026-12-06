// Livraison : node outils/livraison/livrer.mjs preprod|prod
// Ordre : npm run auto -> construction (base adaptée) -> numéro de version -> publication sur la branche gh-pages (sans force).
// preprod -> /lumis/preprod/ ; prod -> racine /lumis/ (le dossier preprod/ est conservé).
import { execSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const cible = process.argv[2];
if (!['preprod', 'prod'].includes(cible)) { console.error('usage : livrer.mjs preprod|prod'); process.exit(2); }
const racine = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../..');
process.chdir(racine);
const DEPOT = 'Vialou07/lumis';
const NOREPLY = '123634510+Vialou07@users.noreply.github.com';
const run = (cmd, opts = {}) => {
  const r = spawnSync(cmd, { shell: true, encoding: 'utf8', stdio: opts.quiet ? 'pipe' : 'inherit', cwd: opts.cwd });
  if (r.status !== 0) { console.error(`ECHEC : ${cmd}\n${r.stdout ?? ''}${r.stderr ?? ''}`); process.exit(1); }
  return (r.stdout ?? '').trim();
};

if (cible === 'prod' && !process.argv.includes('--grille-verte')) {
  console.error('Production refusée : ajouter --grille-verte une fois la grille du propriétaire au vert (ordre du chef d\'orchestre).');
  process.exit(3);
}
// garde-fous avant tout envoi
const adresses = run('git log --format=%ae', { quiet: true }).split('\n').filter((x, i, a) => a.indexOf(x) === i);
if (adresses.some((a) => a !== NOREPLY)) { console.error('Adresse non anonyme dans l\'historique, arrêt.'); process.exit(1); }
if (spawnSync('git grep -i -q -E "gm""ail|phase""neutre"', { shell: true }).status === 0) { console.error('Donnée personnelle dans le dépôt, arrêt.'); process.exit(1); }

// 1. grille automatique
run('npm run auto');

// 2. version : 0.1.<n> ; n monte à chaque livraison (préproduction ou production)
const vf = path.join('outils', 'livraison', 'version.json');
const v = JSON.parse(fs.readFileSync(vf, 'utf8'));
const [ma, mi, pa] = v.version.split('.').map(Number);
const version = `${ma}.${mi}.${pa + 1}`;
const sousChemin = cible === 'preprod' ? '/lumis/preprod/' : '/lumis/';
const commit = run('git rev-parse --short HEAD', { quiet: true });
const sale = run('git status --porcelain', { quiet: true }) ? '+modifs' : '';

// 3. construction
fs.rmSync('dist', { recursive: true, force: true });
run(`npm run build -- --base=${sousChemin}`, { quiet: false });
const date = new Date().toISOString();
fs.writeFileSync('dist/version.json', JSON.stringify({ version, cible, commit: commit + sale, date }) + '\n');
const idx = path.join('dist', 'index.html');
let html = fs.readFileSync(idx, 'utf8');
html = html.replace('<head>', `<head>\n    <meta name="lumis-version" content="${version}">`);
fs.writeFileSync(idx, html);

// 4. publication sur gh-pages dans un clone temporaire (jamais de force)
const url = `https://github.com/${DEPOT}.git`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lumis-pages-'));
const existe = spawnSync(`git ls-remote --exit-code --heads ${url} gh-pages`, { shell: true }).status === 0;
if (existe) run(`git clone --quiet --branch gh-pages --single-branch ${url} "${tmp}"`);
else { run(`git init --quiet -b gh-pages "${tmp}"`); run(`git remote add origin ${url}`, { cwd: tmp }); }
run(`git config user.name Vialou07`, { cwd: tmp });
run(`git config user.email ${NOREPLY}`, { cwd: tmp });
const garde = cible === 'preprod' ? ['.git'] : ['.git', 'preprod'];
const vider = (d) => { for (const f of fs.readdirSync(d)) if (!garde.includes(f)) fs.rmSync(path.join(d, f), { recursive: true, force: true }); };
const dest = cible === 'preprod' ? path.join(tmp, 'preprod') : tmp;
fs.mkdirSync(dest, { recursive: true });
if (cible === 'preprod') fs.rmSync(dest, { recursive: true, force: true }); else vider(tmp);
fs.cpSync('dist', dest, { recursive: true });
fs.writeFileSync(path.join(tmp, '.nojekyll'), '');
run('git add -A', { cwd: tmp });
const msg = path.join(tmp, '.git', 'MSG');
fs.writeFileSync(msg, `Livraison ${cible} ${version} (${commit})\n`);
run(`git commit --quiet -F "${msg}" --allow-empty`, { cwd: tmp });
run('git push --quiet origin gh-pages', { cwd: tmp });
fs.rmSync(tmp, { recursive: true, force: true });

fs.writeFileSync(vf, JSON.stringify({ version }) + '\n');
const lien = `https://vialou07.github.io${sousChemin}`;
console.log(`LIVRE ${cible} ${version} (${commit}${sale}) -> ${lien}`);
console.log('Penser à ajouter la ligne dans Docs/LIVRAISONS.md et à commiter outils/livraison/version.json.');
