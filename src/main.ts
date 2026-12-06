import { monterInterface } from './interface/interface';
import Phaser from 'phaser';

class SceneVide extends Phaser.Scene {
  constructor() { super('vide'); }
  create() {
    this.cameras.main.setBackgroundColor('#141a2a');
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'jeu',
  width: 390,
  height: 844,
  backgroundColor: '#141a2a',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [SceneVide],
});

monterInterface(document.body);
