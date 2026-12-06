import Phaser from 'phaser';
import { trouverChemin, type Case } from './chemin';
import { CARTE_ESSAI, DEPART_ESSAI } from './carteEssai';

const T = 16;            // taille d'une tuile, en pixels du jeu
const ZOOM = 3;          // échelle entière : pas de flou
const RAYON = 72;     // rayon de la lueur
const VITESSE = 70;      // pixels du jeu par seconde
const ENTIER = (v: number) => Math.round(v);

export type ModeLumiere = 'masque' | 'lumieres';

export class SceneMonde extends Phaser.Scene {
  private mode: ModeLumiere = 'masque';
  private joueur!: Phaser.GameObjects.Image;
  private chemin: Case[] = [];
  private cible: Case | null = null;
  private halo?: Phaser.GameObjects.Image;
  private lueur?: Phaser.GameObjects.Light;
  private marque!: Phaser.GameObjects.Image;
  private tuile: Case = { ...DEPART_ESSAI };
  private largeur = CARTE_ESSAI[0].length;
  private hauteur = CARTE_ESSAI.length;

  constructor() { super('monde'); }

  init(donnees: { mode?: ModeLumiere }) { if (donnees?.mode) this.mode = donnees.mode; }

  private libre = (x: number, y: number) => { const c = CARTE_ESSAI[y]?.[x]; return c === '.' || c === ','; };

  create() {
    this.fabriquerTextures();
    const W = this.largeur * T, H = this.hauteur * T;
    const sol = this.add.image(0, 0, 'carte').setOrigin(0);
    this.marque = this.add.image(0, 0, 'marque').setVisible(false).setDepth(5);
    this.joueur = this.add.image(0, 0, 'joueur').setDepth(10);
    this.placer(this.tuile);

    if (this.mode === 'lumieres') {
      this.lights.enable().setAmbientColor(0x06070c);
      sol.setLighting(true); this.joueur.setLighting(true);
      this.lueur = this.lights.addLight(this.joueur.x, this.joueur.y, RAYON, 0xffe0a0, 2.2);
    } else {
      this.halo = this.add.image(this.joueur.x, this.joueur.y, 'halo').setDepth(20);
    }

    const cam = this.cameras.main;
    cam.setZoom(ZOOM).setBounds(0, 0, W, H).setRoundPixels(true).startFollow(this.joueur, true, 0.12, 0.12);
    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
      const w = cam.getWorldPoint(p.x, p.y);
      this.aller({ x: Math.floor(w.x / T), y: Math.floor(w.y / T) });
    });
    (window as any).__lumis = {
      pret: true, mode: this.mode,
      tuile: () => ({ ...this.tuile }),
      enMarche: () => this.chemin.length > 0,
      allerA: (x: number, y: number) => this.aller({ x, y }),
      ecranDe: (x: number, y: number) => ({ x: (x * T + T / 2 - cam.worldView.x) * ZOOM, y: (y * T + T / 2 - cam.worldView.y) * ZOOM }),
    };
  }

  /** Le geste du joueur : on calcule un chemin, le cœur n'a rien à décider ici. */
  private aller(cible: Case) {
    const c = trouverChemin(this.libre, this.tuile, cible, this.largeur, this.hauteur);
    if (!c) return;
    this.chemin = c; this.cible = cible;
    this.marque.setPosition(cible.x * T + T / 2, cible.y * T + T / 2).setVisible(c.length > 0);
  }

  private placer(c: Case) { this.joueur.setPosition(c.x * T + T / 2, c.y * T + T / 2); }

  update(_t: number, dt: number) {
    let reste = (VITESSE * dt) / 1000;
    while (reste > 0 && this.chemin.length) {
      const suivant = this.chemin[0];
      const bx = suivant.x * T + T / 2, by = suivant.y * T + T / 2;
      const dx = bx - this.joueur.x, dy = by - this.joueur.y, d = Math.hypot(dx, dy);
      if (d <= reste) {
        this.joueur.setPosition(bx, by); this.tuile = suivant; this.chemin.shift(); reste -= d;
        if (!this.chemin.length) this.marque.setVisible(false);
      } else { this.joueur.x += (dx / d) * reste; this.joueur.y += (dy / d) * reste; reste = 0; }
    }
    this.joueur.setPosition(ENTIER(this.joueur.x), ENTIER(this.joueur.y));
    const vacille = 1 + Math.sin(this.time.now / 140) * 0.02;
    if (this.halo) this.halo.setPosition(this.joueur.x, this.joueur.y).setScale(vacille);
    if (this.lueur) this.lueur.setPosition(this.joueur.x, this.joueur.y).setRadius(RAYON * vacille);
    if (this.marque.visible) this.marque.setAlpha(0.5 + 0.5 * Math.sin(this.time.now / 120));
  }

  /** Tout est dessiné par code : tuiles, personnage, lueur. Un seul canvas pour la carte entière. */
  private fabriquerTextures() {
    const W = this.largeur * T, H = this.hauteur * T;
    const carte = this.textures.createCanvas('carte', W, H)!;
    const g = carte.context; g.imageSmoothingEnabled = false;
    const bruit = (x: number, y: number) => ((x * 73856093) ^ (y * 19349663)) >>> 0;
    for (let y = 0; y < this.hauteur; y++) for (let x = 0; x < this.largeur; x++) {
      const c = CARTE_ESSAI[y][x], px = x * T, py = y * T, n = bruit(x, y) % 7;
      if (c === '#') {
        g.fillStyle = '#4a4458'; g.fillRect(px, py, T, T);
        g.fillStyle = '#5d566e'; g.fillRect(px, py, T, 3);
        g.fillStyle = '#33303f'; g.fillRect(px, py + T - 3, T, 3); g.fillRect(px + 7, py + 3, 1, T - 6);
      } else {
        const herbe = c === ',';
        g.fillStyle = herbe ? '#3d6b45' : '#7a6a58'; g.fillRect(px, py, T, T);
        g.fillStyle = herbe ? '#4c8a55' : '#8c7b67';
        for (let k = 0; k < 4; k++) { const b = bruit(x + k * 5, y + k * 11); g.fillRect(px + (b % 14), py + ((b >> 8) % 14), 2, 2); }
        if (n === 0) { g.fillStyle = herbe ? '#2f5636' : '#5e5042'; g.fillRect(px + 4, py + 9, 3, 1); }
        if (c === 'o') { /* pilier traité plus bas */ }
      }
      if (c === 'o') {
        g.fillStyle = '#7a6a58'; g.fillRect(px, py, T, T);
        g.fillStyle = '#4a4458'; g.fillRect(px + 3, py + 2, 10, 12); g.fillStyle = '#6a6280'; g.fillRect(px + 3, py + 2, 10, 3);
      }
    }
    carte.refresh();

    const j = this.textures.createCanvas('joueur', T, T)!;
    const jg = j.context;
    jg.fillStyle = '#1b1620'; jg.fillRect(4, 14, 8, 1);                    // ombre
    jg.fillStyle = '#e8c9a0'; jg.fillRect(5, 2, 6, 5);                     // tête
    jg.fillStyle = '#5a3a2a'; jg.fillRect(5, 1, 6, 2);                     // cheveux
    jg.fillStyle = '#3f7fbf'; jg.fillRect(4, 7, 8, 5);                     // tunique
    jg.fillStyle = '#2d5a8a'; jg.fillRect(4, 11, 8, 1);
    jg.fillStyle = '#3a2f2a'; jg.fillRect(5, 12, 2, 2); jg.fillRect(9, 12, 2, 2); // pieds
    jg.fillStyle = '#1b1620'; jg.fillRect(6, 4, 1, 1); jg.fillRect(9, 4, 1, 1);   // yeux
    j.refresh();

    const m = this.textures.createCanvas('marque', T, T)!;
    m.context.strokeStyle = '#ffe9a8'; m.context.lineWidth = 1; m.context.strokeRect(2.5, 2.5, 11, 11); m.refresh();

    // Halo du masque : grand carré noir, trou doux au centre (rayon RAYON), fond presque opaque.
    const S = 1024, h = this.textures.createCanvas('halo', S, S)!, hg = h.context;
    const gr = hg.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, RAYON);
    gr.addColorStop(0, 'rgba(8,8,16,0)'); gr.addColorStop(0.3, 'rgba(8,8,16,0.05)');
    gr.addColorStop(0.65, 'rgba(8,8,16,0.6)'); gr.addColorStop(1, 'rgba(8,8,16,0.97)');
    hg.fillStyle = gr; hg.fillRect(0, 0, S, S); // au-delà du rayon, la dernière couleur se prolonge
    h.refresh();
    for (const k of ['carte', 'joueur', 'marque', 'halo']) this.textures.get(k).setFilter(Phaser.Textures.FilterMode.NEAREST);
  }
}
