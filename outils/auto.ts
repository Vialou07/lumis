/** Choisit les étages d'après les fichiers modifiés (git) et les lance. Une ligne si tout va bien.
 *  Étages disponibles : 0 verif (contenu), 2 test (cœur/outils), build (affichage). */
import { execSync, spawnSync } from 'node:child_process';

const sh = (c: string) => { try { return execSync(c, { encoding: 'utf8' }); } catch { return ''; } };
const fichiers = sh('git status --porcelain -uall').split('\n').map((l) => l.slice(3).trim().replace(/^"|"$/g, '')).filter(Boolean);
const touche = (re: RegExp) => fichiers.some((f) => re.test(f));

const etages: [string, string][] = [];
const contenu = touche(/^(contenu|tests\/fixtures)\//);
const coeur = touche(/^(src\/coeur|outils|tests|package\.json)/);
const affichage = touche(/^(src\/(?!coeur)|index\.html|vite\.config)/);
if (contenu || coeur || !fichiers.length) etages.push(['verif', 'npm run verif --silent']);
if (coeur || contenu || affichage || !fichiers.length) etages.push(['test', 'npm test --silent']);
if (affichage) etages.push(['build', 'npm run build --silent']);

const ok: string[] = [];
for (const [nom, cmd] of etages) {
  const r = spawnSync(cmd, { shell: true, encoding: 'utf8' });
  if (r.status !== 0) {
    console.log(`auto ÉCHEC à l'étage ${nom}`);
    console.log(((r.stdout ?? '') + (r.stderr ?? '')).split('\n').filter((l) => l.trim()).slice(-25).join('\n'));
    process.exit(1);
  }
  ok.push(nom);
}
console.log(`auto OK : ${ok.join(', ') || 'rien à vérifier'} (${fichiers.length} fichier(s) modifié(s))`);
