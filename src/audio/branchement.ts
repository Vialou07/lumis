/** Branche le lecteur sur les événements de la page : premier toucher, boutons, et messages des autres modules.
 *  Événements acceptés sur `fenetre` (CustomEvent, detail = chaîne ou objet) :
 *    lumis-son      « tap » ou { effet }           lumis-musique  « village » ou { situation }
 *    lumis-couche   { nom, actif }                 lumis-volume   { canal, valeur }
 *  Tout bouton (ou élément portant data-son) fait un son : « tap » par défaut, data-son="valider" pour un autre, data-son="aucun" pour se taire. */
import type { Lecteur, Situation, Canal } from './lecteur';

export function brancher(lecteur: Lecteur, fenetre: EventTarget, document: EventTarget & { hidden?: boolean }) {
  let touche = false;
  fenetre.addEventListener('premier-toucher', () => { touche = true; lecteur.debloquer(); }, { once: true });
  const detail = (ev: Event) => (ev as CustomEvent).detail;
  fenetre.addEventListener('lumis-son', (ev) => { const d = detail(ev); lecteur.effet(typeof d === 'string' ? d : d?.effet); });
  fenetre.addEventListener('lumis-musique', (ev) => { const d = detail(ev); lecteur.situation((typeof d === 'string' ? d : d?.situation) as Situation); });
  fenetre.addEventListener('lumis-couche', (ev) => { const d = detail(ev); lecteur.couche(d.nom, d.actif !== false); });
  fenetre.addEventListener('lumis-volume', (ev) => { const d = detail(ev); lecteur.volume(d.canal as Canal, d.valeur); });
  // Un bouton touché fait un son (phase de capture : même si l'interface arrête la propagation).
  document.addEventListener('pointerdown', (ev) => {
    const cible = ev.target as (Element | null);
    const b = cible?.closest?.('button, [data-son]') as (HTMLElement | null);
    if (touche) lecteur.reveiller();
    if (b && lecteur.actif) lecteur.effet(b.dataset?.son ?? 'tap');
  }, true);
  document.addEventListener('visibilitychange', () => { if (touche) lecteur.pause(!!document.hidden); });
}
