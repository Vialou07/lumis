/** Moteur de dialogue pur (sans DOM) : lit le format de Docs/histoire/README.md. */
export interface Ligne { qui: string; texte: string }
export interface Choix { texte: string; va: string; donne?: string }
export interface Scene { id: string; lignes: Ligne[]; choix?: Choix[]; suite?: string }
export interface Sequence { id: string; scenes: Scene[] }
export type Marqueurs = Record<string, string>;

export function remplacer(texte: string, m: Marqueurs): string {
  return texte.replace(/\{(\w+)\}/g, (_, k: string) => m[k] ?? '…');
}

export interface EtatDialogue {
  scene: Scene;
  ligne: Ligne;
  /** Présent seulement sur la dernière ligne d'une scène à choix. */
  choix?: Choix[];
}

/** Parcours : suivant() avance d'une ligne ; choisir(i) suit un choix ; renvoie null à la fin. */
export function creerDialogue(seq: Sequence, m: Marqueurs = {}) {
  let s = 0, l = 0, fini = false;
  const etat = (): EtatDialogue | null => {
    if (fini) return null;
    const scene = seq.scenes[s];
    const ligne = { ...scene.lignes[l], texte: remplacer(scene.lignes[l].texte, m) };
    const derniere = l === scene.lignes.length - 1;
    const choix = derniere && scene.choix?.length
      ? scene.choix.map((c) => ({ ...c, texte: remplacer(c.texte, m) })) : undefined;
    return { scene, ligne, choix };
  };
  const aller = (id: string | undefined) => {
    const i = id ? seq.scenes.findIndex((x) => x.id === id) : s + 1;
    if (i < 0 || i >= seq.scenes.length) fini = true; else { s = i; l = 0; }
  };
  return {
    etat,
    suivant(): EtatDialogue | null {
      const sc = seq.scenes[s];
      if (fini) return null;
      if (l < sc.lignes.length - 1) { l++; return etat(); }
      if (sc.choix?.length) return etat(); // il faut choisir
      aller(sc.suite);
      return etat();
    },
    choisir(i: number): EtatDialogue | null {
      const c = seq.scenes[s].choix?.[i];
      if (c) aller(c.va);
      return etat();
    },
    passer() { fini = true; },
  };
}
