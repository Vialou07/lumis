import { monterInterface } from './interface/interface';
import Phaser from 'phaser';
import { monterAudio } from './audio';
import { SceneMonde, type ModeLumiere } from './monde/SceneMonde';

// ?lum=lumieres : variante lumières Phaser (pour la mesure) ; par défaut le masque, voir Docs/decisions/J0-F.md.
const mode: ModeLumiere = new URLSearchParams(location.search).get('lum') === 'lumieres' ? 'lumieres' : 'masque';

const jeu = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'jeu',
  width: 390,
  height: 844,
  backgroundColor: '#05060a',
  pixelArt: true,
  roundPixels: true,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [],
});
jeu.scene.add('monde', SceneMonde, true, { mode });

monterInterface(document.body);
monterAudio();
