// Lancement commun de Chromium pour capture et robot : WebGL logiciel (SwiftShader) pour que le canvas ne sorte jamais vide en headless.
import { chromium } from 'playwright';
export const ARGS_WEBGL = ['--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'];
export const lancer = () => chromium.launch({ args: ARGS_WEBGL });
