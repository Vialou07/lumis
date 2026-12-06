/** Lecteur audio du jeu : musique par situation (fondu enchaîné), couches qui s'ajoutent, bruitages, volumes.
 *  Rien ne démarre avant `debloquer()` (appelé au premier toucher) : un téléphone refuse le son sinon.
 *  Dépendances injectées (contexte, chargement) : le test les remplace par des faux. */
export type Situation = 'titre' | 'village' | 'route' | 'combat' | 'chef' | 'victoire' | 'grotte';
export type Format = 'm4a' | 'mp3';
export type Canal = 'general' | 'musique' | 'effets';

export interface MetaPiste {
  id: string; boucle: boolean; dureeS: number; couche: boolean;
  formats: Record<Format, { decalageMs: number }>;
}
export interface ParamSon { value: number; cancelScheduledValues(t: number): void; setValueAtTime(v: number, t: number): void; linearRampToValueAtTime(v: number, t: number): void }
export interface NoeudGain { gain: ParamSon; connect(n: any): any; disconnect(): void }
export interface SourceSon {
  buffer: any; loop: boolean; loopStart: number; loopEnd: number; onended: null | (() => void);
  connect(n: any): any; start(quand?: number, decalage?: number): void; stop(quand?: number): void; disconnect(): void;
}
export interface ContexteSon {
  state: string; currentTime: number; destination: any;
  resume(): Promise<void>; suspend(): Promise<void>;
  createGain(): NoeudGain; createBufferSource(): SourceSon; decodeAudioData(a: ArrayBuffer): Promise<{ duration: number }>;
}
export interface Dependances {
  creerContexte(): ContexteSon;
  charger(nom: string, format: Format): Promise<ArrayBuffer>; // nom : « musique/village_a », « effets/tap »
  format: Format;
  meta(id: string): MetaPiste | undefined;
  choix(): Record<string, string>;
  stockage?: Pick<Storage, 'getItem' | 'setItem'>;
}
interface Piste { situation: Situation; id: string; src: SourceSon; gain: NoeudGain; couche?: { src: SourceSon; gain: NoeudGain } }

const FONDU = 1; // s, fondu enchaîné entre deux morceaux
const VOLUMES_DEFAUT: Record<Canal, number> = { general: 0.8, musique: 0.7, effets: 0.9 };

export class Lecteur {
  private ctx: ContexteSon | null = null;
  private maitre!: NoeudGain; private gMusique!: NoeudGain; private gEffets!: NoeudGain;
  private volumes: Record<Canal, number> = { ...VOLUMES_DEFAUT };
  private courant: Piste | null = null;
  private demandee: Situation | null = null;
  private avant: Situation | null = null;
  private jeton = 0;
  private couchesVoulues = new Set<string>();
  private tampons = new Map<string, Promise<{ duration: number }>>();
  private dernierEffet = new Map<string, number>();
  /** Effets joués (nom), pour les tests et le débogage. */
  readonly journal: string[] = [];

  constructor(private dep: Dependances) {
    try { const v = dep.stockage?.getItem('lumis.volumes'); if (v) Object.assign(this.volumes, JSON.parse(v)); } catch { /* volumes par défaut */ }
  }
  get actif() { return this.ctx !== null; }
  get situationCourante() { return this.courant?.situation ?? null; }
  get couchesActives() { return [...this.couchesVoulues]; }

  /** À appeler dans le geste du premier toucher : crée le contexte, le réveille, lance la musique demandée (titre par défaut). */
  debloquer() {
    if (this.ctx) return;
    this.ctx = this.dep.creerContexte();
    this.maitre = this.ctx.createGain(); this.gMusique = this.ctx.createGain(); this.gEffets = this.ctx.createGain();
    this.gMusique.connect(this.maitre); this.gEffets.connect(this.maitre); this.maitre.connect(this.ctx.destination);
    this.appliquerVolumes();
    void this.ctx.resume();
    void this.lancer(this.demandee ?? 'titre');
    this.effet('ouvrir');
  }
  /** Sur iPhone, un toucher ultérieur peut être nécessaire pour réveiller le contexte. */
  reveiller() { if (this.ctx && this.ctx.state !== 'running') void this.ctx.resume(); }
  pause(p: boolean) { if (!this.ctx) return; void (p ? this.ctx.suspend() : this.ctx.resume()); }

  /** Demande la musique d'une situation ; jouée tout de suite si débloqué, sinon au déblocage. */
  situation(s: Situation) {
    if (this.demandee && this.demandee !== 'victoire' && s === 'victoire') this.avant = this.demandee;
    this.demandee = s;
    if (this.ctx) void this.lancer(s);
  }
  /** Ajoute (ou retire) une couche à la musique en cours, avec un fondu de 2 s. Le nom est libre (« fanal-1 »). */
  couche(nom: string, actif: boolean) {
    if (actif) this.couchesVoulues.add(nom); else this.couchesVoulues.delete(nom);
    this.appliquerCouche(2);
  }
  volume(canal: Canal, v: number) {
    this.volumes[canal] = Math.max(0, Math.min(1, v));
    try { this.dep.stockage?.setItem('lumis.volumes', JSON.stringify(this.volumes)); } catch { /* sans stockage */ }
    this.appliquerVolumes();
  }
  lireVolume(canal: Canal) { return this.volumes[canal]; }

  /** Joue un bruitage ; ignoré (sans erreur) avant le déblocage ou si le nom est inconnu. */
  effet(nom: string) {
    if (!this.ctx || nom === 'aucun') return;
    const t = this.ctx.currentTime; if (t - (this.dernierEffet.get(nom) ?? -1) < 0.04) return;
    this.dernierEffet.set(nom, t); this.journal.push(nom);
    const c = this.ctx;
    this.tampon('effets/' + nom).then((buf) => {
      const s = c.createBufferSource(); s.buffer = buf; s.connect(this.gEffets); s.start(); s.onended = () => s.disconnect();
    }).catch(() => { /* effet absent : silence plutôt qu'erreur */ });
  }

  private appliquerVolumes() {
    if (!this.ctx) return;
    this.maitre.gain.value = this.volumes.general; this.gMusique.gain.value = this.volumes.musique; this.gEffets.gain.value = this.volumes.effets;
  }
  private tampon(nom: string) {
    let p = this.tampons.get(nom);
    if (!p) { p = this.dep.charger(nom, this.dep.format).then((ab) => this.ctx!.decodeAudioData(ab)); p.catch(() => this.tampons.delete(nom)); this.tampons.set(nom, p); }
    return p;
  }
  private appliquerCouche(duree: number) {
    if (!this.ctx || !this.courant?.couche) return;
    const g = this.courant.couche.gain.gain, t = this.ctx.currentTime;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(this.couchesVoulues.size ? 1 : 0, t + duree);
  }
  private async lancer(s: Situation) {
    const ctx = this.ctx!, jeton = ++this.jeton;
    const id = this.dep.choix()[s], meta = id ? this.dep.meta(id) : undefined;
    if (!id) return;
    if (this.courant?.id === id && meta?.boucle !== false) return;
    let buf: any, bufCouche: any = null;
    try { buf = await this.tampon('musique/' + id); if (meta?.couche) bufCouche = await this.tampon('musique/' + id + '_couche').catch(() => null); } catch { return; }
    if (jeton !== this.jeton) return; // une autre demande est arrivée entre-temps
    const t = ctx.currentTime, dec = (meta?.formats[this.dep.format].decalageMs ?? 0) / 1000;
    const fabriquer = (b: any, boucle: boolean) => {
      const src = ctx.createBufferSource(); src.buffer = b; src.loop = boucle;
      if (boucle) { src.loopStart = dec; src.loopEnd = Math.min(b.duration, dec + (meta?.dureeS ?? b.duration)); }
      const gain = ctx.createGain(); src.connect(gain); return { src, gain };
    };
    const boucle = meta?.boucle !== false;
    const m = fabriquer(buf, boucle); m.gain.connect(this.gMusique); m.gain.gain.setValueAtTime(0, t); m.gain.gain.linearRampToValueAtTime(1, t + (this.courant ? FONDU : 0.4));
    const piste: Piste = { situation: s, id, src: m.src, gain: m.gain };
    m.src.start(t, dec);
    if (bufCouche) {
      const c = fabriquer(bufCouche, true); c.gain.connect(this.gMusique); c.gain.gain.setValueAtTime(this.couchesVoulues.size ? 1 : 0, t); c.src.start(t, dec);
      piste.couche = c;
    }
    const ancienne = this.courant; this.courant = piste;
    if (ancienne) this.eteindre(ancienne, t);
    if (!boucle) m.src.onended = () => { if (this.courant === piste && this.demandee === s) { const retour = this.avant ?? 'village'; this.demandee = retour; this.avant = null; void this.lancer(retour); } };
  }
  private eteindre(p: Piste, t: number) {
    for (const x of [p, p.couche].filter(Boolean) as { src: SourceSon; gain: NoeudGain }[]) {
      x.src.onended = null; x.gain.gain.cancelScheduledValues(t); x.gain.gain.setValueAtTime(x.gain.gain.value, t); x.gain.gain.linearRampToValueAtTime(0, t + FONDU);
      x.src.stop(t + FONDU + 0.05);
    }
  }
}
