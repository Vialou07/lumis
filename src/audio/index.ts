/** Point d'entrée audio : `monterAudio()` depuis main.ts. Le son démarre au premier toucher (événement « premier-toucher »). */
import { Lecteur, type Format, type MetaPiste } from './lecteur';
import { brancher } from './branchement';
import choix from '../../contenu/musique/choix.json';
import candidates from '../../contenu/musique/candidates.json';

const fichiers = import.meta.glob('../../ressources/audio/**/*.{m4a,mp3}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const metas = new Map<string, MetaPiste>((candidates as unknown as MetaPiste[]).map((c) => [c.id, c]));

function formatPris(): Format {
  const a = document.createElement('audio');
  return a.canPlayType('audio/mp4; codecs="mp4a.40.2"') ? 'm4a' : 'mp3';
}
/** Fichier retenu dans ressources/audio ; sinon candidate de la page d'écoute (le choix du propriétaire peut précéder la copie). */
function adresse(nom: string, format: Format) {
  const retenu = fichiers[`../../ressources/audio/${nom}.${format}`];
  return retenu ?? `${import.meta.env.BASE_URL}ecoute/pistes/${nom.replace(/^(musique|effets)\//, (m) => (m === 'effets/' ? 'effets/' : ''))}.${format}`;
}

export function monterAudio() {
  const lecteur = new Lecteur({
    creerContexte: () => new (window.AudioContext ?? (window as any).webkitAudioContext)() as any,
    charger: async (nom, format) => (await fetch(adresse(nom, format))).arrayBuffer(),
    format: formatPris(), meta: (id) => metas.get(id.replace(/_couche$/, '')), choix: () => choix as Record<string, string>,
    stockage: localStorage,
  });
  brancher(lecteur, window, document);
  lecteur.situation('titre');
  (window as any).lumisAudio = lecteur;
  return lecteur;
}
