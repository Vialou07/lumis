import Phaser from 'phaser';
import { trouverChemin, type Case } from './chemin';
import { chargerCarte, caseLibre, dansZone, type Carte, type Tuiles } from './carte';
import tuilesUrl from '../../ressources/images/tuiles.png';
import persosUrl from '../../ressources/images/personnages.png';

const T = 16;            // taille d'une tuile, en pixels du jeu
const ZOOM = 3;          // échelle entière : pas de flou
const RAYON = 64;        // rayon de la lueur
const VITESSE = 62;      // pixels du jeu par seconde
const IMAGES_PAR_SECONDE = 8;
const CARTE_DEPART = 'sous-bois';
const ENTIER = (v: number) => Math.round(v);
const fichiers = import.meta.glob('/ressources/images/*.json', { import: 'default', eager: true }) as Record<string, any>;
const TUILES: Tuiles = fichiers['/ressources/images/tuiles.json'];
const PERSOS = fichiers['/ressources/images/personnages.json'].personnages as Record<string, Record<Dir, number[]>>;
type Dir = 'bas' | 'haut' | 'gauche' | 'droite';
const SEQUENCE = [0, 1, 0, 2];   // repos, pas_a, repos, pas_b

export type ModeLumiere = 'masque' | 'lumieres';

export class SceneMonde extends Phaser.Scene {
  private mode: ModeLumiere = 'masque';
  private carte!: Carte;
  private joueur!: Phaser.GameObjects.Image;
  private dir: Dir = 'haut';
  private temps = 0;
  private chemin: Case[] = [];
  private halo?: Phaser.GameObjects.Image;
  private lueur?: Phaser.GameObjects.Light;
  private marque!: Phaser.GameObjects.Image;
  private tuile!: Case;
  private pnj: { img: Phaser.GameObjects.Image; id: string; dir: Dir }[] = [];

  constructor() { super('monde'); }

  init(donnees: { mode?: ModeLumiere }) { if (donnees?.mode) this.mode = donnees.mode; }

  preload() {
    this.load.spritesheet('tuiles', tuilesUrl, { frameWidth: T, frameHeight: T });
    this.load.spritesheet('persos', persosUrl, { frameWidth: T, frameHeight: T });
  }

  private libre = (x: number, y: number) => caseLibre(this.carte, TUILES, x, y);
  private frameTuile = (nom: string) => TUILES.tuiles[nom];

  create() {
    this.carte = chargerCarte(CARTE_DEPART);
    this.tuile = { ...this.carte.depart };
    for (const k of ['tuiles', 'persos']) this.textures.get(k).setFilter(Phaser.Textures.FilterMode.NEAREST);
    this.fabriquerTextures();
    const W = this.carte.largeur * T, H = this.carte.hauteur * T;
    const sol = this.add.image(0, 0, 'sol').setOrigin(0);
    const objets: Phaser.GameObjects.Image[] = [sol];
    this.poserDecor(objets);
    this.marque = this.add.image(0, 0, 'marque').setVisible(false).setDepth(5);
    this.joueur = this.add.image(0, 0, 'persos', PERSOS.joueur[this.dir][0]);
    this.placer(this.tuile);
    objets.push(this.joueur);
    for (const p of this.carte.personnages) {
      const img = this.add.image(p.x * T + T / 2, p.y * T + T / 2, 'persos', PERSOS[p.id]?.[p.dir][0] ?? 0).setDepth(p.y * T + T);
      this.pnj.push({ img, id: p.id, dir: p.dir }); objets.push(img);
    }

    if (this.mode === 'lumieres') {
      this.lights.enable().setAmbientColor(0x10142a);
      for (const o of objets) o.setLighting(true);
      this.lueur = this.lights.addLight(this.joueur.x, this.joueur.y, RAYON, 0xffd890, 2.0);
    } else {
      this.halo = this.add.image(this.joueur.x, this.joueur.y, 'halo').setDepth(2000);
    }

    const cam = this.cameras.main;
    cam.setZoom(ZOOM).setBounds(0, 0, W, H).setRoundPixels(true).startFollow(this.joueur, true, 0.12, 0.12);
    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
      const w = cam.getWorldPoint(p.x, p.y);
      this.aller({ x: Math.floor(w.x / T), y: Math.floor(w.y / T) });
    });
    (window as any).__lumis = {
      pret: true, mode: this.mode, carte: this.carte.id,
      tuile: () => ({ ...this.tuile }),
      enMarche: () => this.chemin.length > 0,
      allerA: (x: number, y: number) => this.aller({ x, y }),
      ecranDe: (x: number, y: number) => ({ x: (x * T + T / 2 - cam.worldView.x) * ZOOM, y: (y * T + T / 2 - cam.worldView.y) * ZOOM }),
      taille: () => ({ largeur: this.carte.largeur, hauteur: this.carte.hauteur }),
    };
  }

  /** Le geste du joueur : on calcule un chemin, le cœur n'a rien à décider ici. */
  private aller(cible: Case) {
    const c = trouverChemin(this.libre, this.tuile, cible, this.carte.largeur, this.carte.hauteur);
    if (!c) return;
    this.chemin = c;
    this.marque.setPosition(cible.x * T + T / 2, cible.y * T + T / 2).setVisible(c.length > 0);
  }

  private placer(c: Case) { this.joueur.setPosition(c.x * T + T / 2, c.y * T + T / 2); }

  update(_t: number, dt: number) {
    let reste = (VITESSE * dt) / 1000;
    const avant = { x: this.joueur.x, y: this.joueur.y };
    while (reste > 0 && this.chemin.length) {
      const suivant = this.chemin[0];
      const bx = suivant.x * T + T / 2, by = suivant.y * T + T / 2;
      const dx = bx - this.joueur.x, dy = by - this.joueur.y, d = Math.hypot(dx, dy);
      if (d > 0.01) this.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'droite' : 'gauche') : (dy > 0 ? 'bas' : 'haut');
      if (d <= reste) {
        this.joueur.setPosition(bx, by); this.tuile = suivant; this.chemin.shift(); reste -= d;
        if (!this.chemin.length) this.marque.setVisible(false);
      } else { this.joueur.x += (dx / d) * reste; this.joueur.y += (dy / d) * reste; reste = 0; }
    }
    const marche = this.chemin.length > 0 && (this.joueur.x !== avant.x || this.joueur.y !== avant.y);
    this.temps = marche ? this.temps + dt / 1000 : 0;
    const rang = marche ? SEQUENCE[Math.floor(this.temps * IMAGES_PAR_SECONDE) % 4] : 0;
    this.joueur.setFrame(PERSOS.joueur[this.dir][rang]);
    this.joueur.setPosition(ENTIER(this.joueur.x), ENTIER(this.joueur.y)).setDepth(this.joueur.y + T / 2);
    const vacille = 1 + Math.sin(this.time.now / 140) * 0.02 + Math.sin(this.time.now / 53) * 0.01;
    if (this.halo) this.halo.setPosition(this.joueur.x, this.joueur.y).setScale(vacille);
    if (this.lueur) this.lueur.setPosition(this.joueur.x, this.joueur.y).setRadius(RAYON * vacille);
    if (this.marque.visible) this.marque.setAlpha(0.5 + 0.5 * Math.sin(this.time.now / 120));
  }

  /** Décor : peint une fois dans un seul canvas, sous le joueur. Les tuiles ne se chevauchent pas et le joueur n'entre jamais
   *  dans une case bloquante : aucun tri en profondeur n'est nécessaire (mesuré : une image par rangée coûtait +9 ms en rendu logiciel). */
  private poserDecor(liste: Phaser.GameObjects.Image[]) {
    const c = this.carte;
    const src = this.textures.get('tuiles').getSourceImage() as CanvasImageSource;
    const tex = this.textures.createCanvas('decor', c.largeur * T, c.hauteur * T)!, g = tex.context;
    for (let y = 0; y < c.hauteur; y++) for (let x = 0; x < c.largeur; x++) {
      let nom = c.legende[c.decor[y][x]];
      if (!nom && c.sol[y][x] === '#') nom = 'foret_dense';
      const f = nom ? this.frameTuile(nom) : undefined;
      if (f !== undefined) g.drawImage(src, (f % TUILES.colonnes) * T, Math.floor(f / TUILES.colonnes) * T, T, T, x * T, y * T, T, T);
    }
    tex.refresh(); tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
    liste.push(this.add.image(0, 0, 'decor').setOrigin(0).setDepth(1));
  }

  /** Le sol est peint une fois dans un canvas, à partir de la planche de tuiles. */
  private fabriquerTextures() {
    const c = this.carte, W = c.largeur * T, H = c.hauteur * T;
    const sol = this.textures.createCanvas('sol', W, H)!;
    const g = sol.context; g.imageSmoothingEnabled = false;
    const src = this.textures.get('tuiles').getSourceImage() as CanvasImageSource;
    const bruit = (x: number, y: number) => ((x * 73856093) ^ (y * 19349663)) >>> 0;
    const poser = (nom: string, x: number, y: number) => {
      const f = TUILES.tuiles[nom]; g.drawImage(src, (f % TUILES.colonnes) * T, Math.floor(f / TUILES.colonnes) * T, T, T, x * T, y * T, T, T);
    };
    const chemin = (x: number, y: number) => x < 0 || y < 0 || x >= c.largeur || y >= c.hauteur || c.sol[y][x] === '.';
    for (let y = 0; y < c.hauteur; y++) for (let x = 0; x < c.largeur; x++) {
      const n = bruit(x, y) % 20, clair = dansZone(c.zones.clair, x, y);
      if (dansZone(c.zones.pave, x, y) && c.sol[y][x] !== '#') { poser('pave', x, y); continue; }
      if (c.sol[y][x] === '.') {
        const N = !chemin(x, y - 1), S = !chemin(x, y + 1), O = !chemin(x - 1, y), E = !chemin(x + 1, y);
        const v = N ? (O ? 'nw' : E ? 'ne' : 'n') : S ? (O ? 'sw' : E ? 'se' : 's') : O ? 'w' : E ? 'e' : '';
        poser(v ? `chemin_${v}` : 'chemin', x, y); continue;
      }
      poser(clair ? (n < 2 ? 'herbe_fleurs' : n < 6 ? 'herbe_2' : 'herbe') : (n < 8 ? 'herbe_sombre_2' : 'herbe_sombre'), x, y);
    }
    sol.refresh();
    this.textures.get('sol').setFilter(Phaser.Textures.FilterMode.NEAREST);

    const m = this.textures.createCanvas('marque', T, T)!;
    m.context.strokeStyle = '#ffe9a8'; m.context.lineWidth = 1; m.context.strokeRect(2.5, 2.5, 11, 11); m.refresh();
    this.textures.get('marque').setFilter(Phaser.Textures.FilterMode.NEAREST);

    // Nuit bleutée, jamais noire : bleu nuit translucide, cœur chaud et doux (une seule image, un seul passage).
    const S = 1024, h = this.textures.createCanvas('halo', S, S)!, hg = h.context;
    const gr = hg.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, RAYON * 1.7);
    gr.addColorStop(0, 'rgba(255,184,104,0.20)'); gr.addColorStop(0.18, 'rgba(255,170,90,0.10)'); gr.addColorStop(0.3, 'rgba(60,50,60,0.12)');
    gr.addColorStop(0.45, 'rgba(10,14,40,0.52)'); gr.addColorStop(0.75, 'rgba(8,12,34,0.78)'); gr.addColorStop(1, 'rgba(8,12,34,0.84)');
    hg.fillStyle = gr; hg.fillRect(0, 0, S, S);
    h.refresh();
    this.textures.get('halo').setFilter(Phaser.Textures.FilterMode.NEAREST);
  }
}
