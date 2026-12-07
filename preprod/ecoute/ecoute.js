// Page d'ecoute : se remplit depuis pistes/liste.json (candidates par situation + bruitages). Aucun paquet externe.
const CLE = 'lumis.ecoute.choix';
const choix = JSON.parse(localStorage.getItem(CLE) || '{}');
const $ = (s) => document.querySelector(s);
const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };

function exporter() {
  const t = JSON.stringify(choix);
  $('#texte').value = t; localStorage.setItem(CLE, t);
}
function audio(base) {
  const a = el('audio'); a.controls = true; a.loop = true; a.preload = 'none';
  for (const [f, type] of [['m4a', 'audio/mp4'], ['mp3', 'audio/mpeg']]) { const s = el('source'); s.src = `${base}.${f}`; s.type = type; a.append(s); }
  a.addEventListener('play', () => document.querySelectorAll('audio').forEach((o) => { if (o !== a) o.pause(); }));
  return a;
}
function carte(sit, c, cartes) {
  const d = el('div', 'carte'); const tete = el('div', 'tete');
  tete.append(el('span', 'nom', c.titre), el('span', 'info', `${c.bpm ? c.bpm + ' bpm, ' : ''}${c.dureeS} s, ${c.boucle ? 'boucle' : 'une fois'}`));
  const b = el('button', 'gris', 'je garde');
  const maj = () => { const g = choix[sit.id] === c.id; d.classList.toggle('garde', g); b.classList.toggle('garde', g); b.textContent = g ? 'gardee' : 'je garde'; };
  b.onclick = () => { if (choix[sit.id] === c.id) delete choix[sit.id]; else choix[sit.id] = c.id; cartes.forEach((f) => f()); exporter(); };
  cartes.push(maj);
  d.append(tete, audio(`pistes/${c.id}`), el('div', 'info', `${c.id} - ${c.auteur ? `composée, ${c.auteur}, ${String(c.licence).split(' (')[0]}` : ({ kenney: 'pack Kenney (CC0)', ninja: 'composée (Ninja Adventure)' }[c.origine] || 'composition originale')}`), b);
  maj(); return d;
}
fetch('pistes/liste.json').then((r) => r.json()).then((liste) => {
  const cont = $('#contenu'); cont.textContent = ''; const cartes = [];
  for (const sit of liste.situations) {
    cont.append(el('h2', '', sit.libelle));
    if (!sit.candidates.length) cont.append(el('p', 'aide', 'Aucune candidate pour le moment.'));
    const manches = [[1, 'Première manche (générées par script, Kenney, Ninja Adventure)'], [2, 'Nouvelle manche : morceaux composés par des musiciens, licence libre']];
    for (const [n, titre] of manches) {
      const liste2 = sit.candidates.filter((c) => (c.manche || 1) === n); if (!liste2.length) continue;
      cont.append(el('h3', 'manche', titre)); liste2.forEach((c) => cont.append(carte(sit, c, cartes)));
    }
  }
  if (liste.effets?.length) {
    cont.append(el('h2', '', 'Bruitages'), el('p', 'aide', 'Un bruitage par action : touche pour ecouter. Dis lesquels changer.'));
    const PAS = [['terre', 'A : terre feutree'], ['feuilles', 'B : feuilles seches discretes'], ['mousse', 'C : mousse humide']];
    const estPas = (e) => PAS.some(([k]) => e.id.startsWith(`pas_${k}_`));
    const ext = new Audio().canPlayType('audio/mp4') ? 'm4a' : 'mp3';
    if (liste.effets.some(estPas)) {
      cont.append(el('h2', '', 'Pas de la nuit (candidats, rien n est branche dans le jeu)'), el('p', 'aide', 'Chaque bouton joue six pas de suite, trois prises tirees a tour de role, tres bas (les ecouter avec le volume du telephone un peu plus haut que d habitude). Dis A, B ou C, ou aucun.'));
      const pe = el('div', 'effets'); let minuteur = 0;
      for (const [k, nom] of PAS) { const b = el('button', 'gris', nom); b.onclick = () => { clearInterval(minuteur); let i = 0; const pas = () => { if (i >= 6) { clearInterval(minuteur); return; } new Audio(`pistes/effets/pas_${k}_${[1, 2, 3, 2, 1, 3][i++]}.${ext}`).play(); }; pas(); minuteur = setInterval(pas, 520); }; pe.append(b); }
      cont.append(pe); cont.append(el('h2', '', 'Autres bruitages'));
    }
    const ef = el('div', 'effets');
    for (const e of liste.effets.filter((e) => !estPas(e))) { const b = el('button', 'gris', e.titre); b.onclick = () => { const a = new Audio(`pistes/effets/${e.id}.${new Audio().canPlayType('audio/mp4') ? 'm4a' : 'mp3'}`); a.play(); }; ef.append(b); }
    cont.append(ef);
  }
  exporter();
}).catch((e) => { $('#contenu').textContent = 'Liste introuvable : ' + e.message; });
$('#copier').onclick = async () => {
  const t = $('#texte'); t.select();
  try { await navigator.clipboard.writeText(t.value); $('#etat').textContent = 'copie'; } catch { document.execCommand('copy'); $('#etat').textContent = 'copie (ou selectionne a la main)'; }
};
