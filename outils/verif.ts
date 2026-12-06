/** Étage 0 : valide contenu/ contre contenu/_schemas/ + références croisées. Accepte un contenu vide ou partiel.
 *  Usage : tsx outils/verif.ts [dossier-contenu]   (code 1 si échec ; une ligne si tout va bien) */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import Ajv from 'ajv';

export interface Resultat { fichiers: number; entrees: number; erreurs: string[] }

const lire = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const jsons = (d: string): string[] =>
  readdirSync(d).flatMap((n) => {
    const p = join(d, n);
    return statSync(p).isDirectory() ? jsons(p) : n.endsWith('.json') ? [p] : [];
  });

export function verifier(racine: string, schemasDir = resolve('contenu/_schemas')): Resultat {
  const erreurs: string[] = [];
  let fichiers = 0, entrees = 0;
  const ajv = new Ajv({ allErrors: true, strict: false });
  const ids: Record<string, Map<string, any>> = {};
  if (!existsSync(racine)) return { fichiers, entrees, erreurs };
  for (const dossier of readdirSync(racine).filter((n) => !n.startsWith('_') && statSync(join(racine, n)).isDirectory())) {
    const sch = join(schemasDir, `${dossier}.schema.json`);
    const valider = existsSync(sch) ? ajv.compile(lire(sch)) : null;
    ids[dossier] = new Map();
    for (const f of jsons(join(racine, dossier))) {
      fichiers++;
      const nom = `${dossier}/${f.slice(join(racine, dossier).length + 1).split(sep).join('/')}`;
      let data: any;
      try { data = lire(f); } catch (e) { erreurs.push(`${nom} : JSON illisible (${(e as Error).message})`); continue; }
      for (const [i, e] of (Array.isArray(data) ? data : [data]).entries()) {
        entrees++;
        const ou = Array.isArray(data) ? `${nom}[${i}]` : nom;
        if (valider && !valider(e)) {
          for (const er of valider.errors!) erreurs.push(`${ou} : ${er.instancePath || '/'} ${er.message}`);
        }
        if (typeof e?.id === 'string') {
          if (ids[dossier].has(e.id)) erreurs.push(`${ou} : id en double « ${e.id} »`);
          ids[dossier].set(e.id, e);
        }
      }
    }
  }
  // références croisées (seulement si le dossier cible existe, pour accepter un contenu partiel)
  const ref = (de: string, champ: string, vers: string) => {
    if (!ids[de] || !ids[vers]) return;
    for (const [id, e] of ids[de]) {
      for (const v of [e[champ]].flat()) {
        if (typeof v === 'string' && !ids[vers].has(v)) erreurs.push(`${de} « ${id} » : ${champ} → « ${v} » n'existe pas dans ${vers}`);
      }
    }
  };
  ref('attaques', 'type', 'types');
  ref('especes', 'type', 'types');
  ref('especes', 'attaques', 'attaques');
  return { fichiers, entrees, erreurs };
}

const direct = process.argv[1]?.split(sep).join('/').endsWith('outils/verif.ts');
if (direct) {
  const r = verifier(resolve(process.argv[2] ?? 'contenu'));
  if (r.erreurs.length) {
    console.log(`verif ÉCHEC : ${r.erreurs.length} problème(s) sur ${r.fichiers} fichier(s)`);
    r.erreurs.slice(0, 25).forEach((e) => console.log('  ' + e));
    if (r.erreurs.length > 25) console.log(`  … ${r.erreurs.length - 25} de plus`);
    process.exit(1);
  }
  console.log(`verif OK : ${r.fichiers} fichier(s), ${r.entrees} entrée(s)`);
}
