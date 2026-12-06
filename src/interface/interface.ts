import './style.css';
import { TEXTES } from './textes';
import { creerDialogue, type Sequence, type Marqueurs, type EtatDialogue } from './dialogue';

const sequences = import.meta.glob('../../contenu/dialogues/*.json', { eager: true, import: 'default' }) as Record<string, Sequence>;
const quetes = import.meta.glob('../../contenu/quetes/*.json', { eager: true, import: 'default' }) as Record<string, { etapes: { objectif: string }[] }>;
const persos = import.meta.glob('../../contenu/personnages/*.json', { eager: true, import: 'default' }) as Record<string, { id: string; nom: string }>;

const VERSION: string = (import.meta as any).env?.VITE_VERSION ?? 'dev';
const noms: Record<string, string> = {};
for (const p of Object.values(persos)) noms[p.id] = p.nom;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', texte = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (texte) e.textContent = texte;
  return e;
}

export interface Interface {
  /** Joue une séquence de dialogue par son id (ex. 01_noir). */
  dialogue(id: string, marqueurs?: Marqueurs): void;
  objectif(texte: string): void;
}

/** Monte titre, barre, objectif, dialogues par-dessus le canvas. Émet « premier-toucher » sur window au premier toucher. */
export function monterInterface(racine: HTMLElement): Interface {
  const lm = el('div', 'lm');
  racine.appendChild(lm);

  // Jeu : objectif, panneau, dialogue, barre.
  const objectif = el('div', 'lm-objectif'); objectif.hidden = true;
  const panneau = el('div', 'lm-panneau'); panneau.hidden = true;
  const dlg = el('div', 'lm-dialogue'); dlg.hidden = true;
  const barre = el('nav', 'lm-barre'); barre.hidden = true;

  const fixerObjectif = (t: string) => { objectif.replaceChildren(); const b = el('b', '', TEXTES.objectif + ' : '); objectif.append(b, t); };
  const etape = Object.values(quetes)[0]?.etapes?.[0]?.objectif;
  if (etape) fixerObjectif(etape);

  let ouvert = '';
  const boutons: Record<string, HTMLButtonElement> = {};
  const fermerPanneau = () => {
    ouvert = ''; panneau.hidden = true;
    for (const b of Object.values(boutons)) b.setAttribute('aria-pressed', 'false');
  };
  const ouvrirPanneau = (id: string, nom: string) => {
    if (ouvert === id) { fermerPanneau(); return; }
    fermerPanneau(); ouvert = id; panneau.hidden = false;
    boutons[id].setAttribute('aria-pressed', 'true');
    panneau.replaceChildren(el('h2', '', nom));
    if (id === 'menu') panneau.append(el('p', 'lm-version', `${TEXTES.version} : ${VERSION}`));
    else panneau.append(el('p', '', TEXTES.panneauVide));
    const f = el('button', '', TEXTES.fermer); f.onclick = fermerPanneau; panneau.append(f);
  };
  for (const o of TEXTES.onglets) {
    const b = el('button'); b.type = 'button'; b.dataset.onglet = o.id; b.setAttribute('aria-pressed', 'false');
    b.append(el('span', '', o.icone), document.createTextNode(o.nom));
    b.onclick = () => ouvrirPanneau(o.id, o.nom);
    boutons[o.id] = b; barre.append(b);
  }

  // Dialogue.
  let courant: ReturnType<typeof creerDialogue> | null = null;
  const afficher = (e: EtatDialogue | null) => {
    if (!e) { dlg.hidden = true; courant = null; return; }
    dlg.hidden = false; dlg.replaceChildren();
    const qui = el('div', 'lm-qui', noms[e.ligne.qui] ?? (e.ligne.qui === 'joueur' ? '' : ''));
    const texte = el('div', 'lm-texte', e.ligne.texte);
    dlg.append(qui, texte);
    if (e.choix) {
      const c = el('div', 'lm-choix');
      e.choix.forEach((ch, i) => { const b = el('button', '', ch.texte); b.type = 'button'; b.dataset.choix = String(i); b.onclick = () => afficher(courant!.choisir(i)); c.append(b); });
      dlg.append(c);
    } else {
      const a = el('div', 'lm-actions');
      const s = el('button', 'lm-suivant', TEXTES.suivant); s.type = 'button'; s.dataset.action = 'suivant'; s.onclick = () => afficher(courant!.suivant());
      const p = el('button', '', TEXTES.passer); p.type = 'button'; p.dataset.action = 'passer'; p.onclick = () => { courant!.passer(); afficher(null); };
      a.append(p, s); dlg.append(a);
    }
  };
  const api: Interface = {
    dialogue(id, m = {}) {
      const seq = Object.values(sequences).find((s) => s.id === id);
      if (!seq) return;
      courant = creerDialogue(seq, { joueur: 'toi', ...m });
      afficher(courant.etat());
    },
    objectif: fixerObjectif,
  };

  // Titre.
  const titre = el('div', 'lm-titre'); titre.dataset.ecran = 'titre';
  titre.append(el('h1', '', TEXTES.titre), el('p', '', TEXTES.toucher));
  const standalone = matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  let invite: any = null;
  const zoneInstall = el('div', 'lm-install'); zoneInstall.hidden = true;
  const boutonInstall = el('button', '', TEXTES.installerBouton); boutonInstall.hidden = true;
  zoneInstall.append(boutonInstall);
  if (!standalone) {
    if (ios) { zoneInstall.prepend(el('div', '', TEXTES.installer)); zoneInstall.hidden = false; }
    addEventListener('beforeinstallprompt', (ev) => { ev.preventDefault(); invite = ev; zoneInstall.hidden = false; boutonInstall.hidden = false; });
    boutonInstall.onclick = (ev) => { ev.stopPropagation(); invite?.prompt(); };
  }
  titre.append(zoneInstall);
  titre.addEventListener('pointerdown', (ev) => {
    if ((ev.target as HTMLElement).closest('.lm-install')) return;
    window.dispatchEvent(new CustomEvent('premier-toucher'));
    titre.remove(); objectif.hidden = false; barre.hidden = false;
    api.dialogue('01_noir');
  }, { once: false });

  lm.append(objectif, panneau, dlg, barre, titre);

  if ('serviceWorker' in navigator) {
    addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
  }
  return api;
}
