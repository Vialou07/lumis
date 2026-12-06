# Recherche technique : jeu mobile 2D de capture de créatures (Lumis_Mobile)

Date de la recherche : 2026-12-06. Sources : pages lues le jour même. Mention « non vérifié » = pas lu sur une source officielle.

## Recommandation (10 lignes)

1. Pile : TypeScript + Vite 8.4.1 + Phaser 4.2.1 (MIT) + Tiled 1.12.2 (export JSON) + Vitest 5.1.2 + Playwright 1.65, publié en PWA sur GitHub Pages (dépôt public, déploiement par GitHub Actions).
2. Ton hypothèse tient presque entièrement : Phaser 4 est sorti en version stable (4.0.0 le 10/04/2026), donc plus de risque « bêta ».
3. Phaser 4 apporte justement ce que tu veux : lumières 2D par pixel (`setLighting(true)`, cartes normales facultatives, lumières à hauteur `z`) fonctionnant aussi sur les tuiles ; tuiles Tiled JSON ; particules ; tactile ; mise à l'échelle.
4. Menus en HTML/CSS par-dessus le canvas : bon choix (accessibilité, texte net, zones tactiles), à condition de bloquer le zoom/défilement du navigateur.
5. Distribution : un lien (GitHub Pages) + « Ajouter à l'écran d'accueil » marche sur Android ET iPhone ; c'est la seule voie iPhone sans Mac ni 99 $/an.
6. APK Android : possible plus tard via Bubblewrap (TWA) ou Capacitor 9, mais demande Android Studio/SDK et, depuis le 30/09/2026, l'enregistrement du développeur chez Google (compte gratuit « distribution limitée », 50 appareils) : à ne faire que si la PWA ne suffit pas.
7. Risque 1 : le moteur de lumière de Phaser 4 casse le regroupement (batching) des sprites : n'allumer que ce qui doit l'être, et mesurer sur un vrai téléphone moyen.
8. Risque 2 : sur iPhone, les sauvegardes en navigateur Safari peuvent être effacées après 7 jours sans visite ; l'app installée sur l'écran d'accueil est exemptée. Prévoir export/import de sauvegarde puis sauvegarde en ligne.
9. Risque 3 : WebKit de Playwright sous Windows n'est pas Safari ; la validation finale iPhone exige un vrai iPhone (ami) ; le serveur de dev sur le réseau local est en HTTP, donc sans service worker.
10. Écarté : Godot 4 (export web lourd, Safari/WebGL2 signalé comme problématique, scènes binaires/éditeur graphique) ; PixiJS/Excalibur/KAPLAY n'apportent pas plus que Phaser ici.

## 1. Moteurs

### 1.1 Phaser (fiche)

| Point | Fait | Source |
|---|---|---|
| Dernière version stable | v4.2.1, 9 juillet 2026 (marquée « Latest ») | https://github.com/phaserjs/phaser/releases |
| Version 4 | 4.0.0 stable le 10 avril 2026 ; 4.1.0 (30/04), 4.2.0 (19/06), 4.2.1 (09/07). RC7 le 25/03/2026 | idem |
| Licence | MIT | https://github.com/phaserjs/phaser |
| Nouveautés v4 | nouveau moteur WebGL à nœuds de rendu, système de filtres unifié (flou, lueur, ombre, bloom, matrice de couleurs), SpriteGPULayer (très nombreux sprites en un appel), TilemapGPULayer (une couche de carte = un quad), éclairage simplifié | idem |
| Taille | `dist/phaser.min.js` = 1 375 976 octets (≈1,3 Mo avant gzip) ; version arcade-physics seule 1 266 396 octets. Taille après compression : non vérifié | https://data.jsdelivr.com/v1/packages/npm/phaser@4.2.1?structure=flat |
| Installation | `npm install phaser` ; gabarit `npm create @phaserjs/game@latest` | https://github.com/phaserjs/phaser |
| Langages | JavaScript ou TypeScript, définitions de types fournies | https://docs.phaser.io/phaser/getting-started/what-is-phaser |
| Tuiles Tiled | JSON Tiled analysé (orthogonal, isométrique, hexagonal, décalé) ; une couche = une seule image de tileset intégrée ; « collection d'images » NON supportée ; groupes de couches aplatis (nom `Groupe/Couche`) ; `createLayer(id, tileset, x, y, gpu)` | https://docs.phaser.io/api-documentation/class/tilemaps-tilemap |
| Lumières 2D | `setLighting(true)` sur tout objet (sprites, tuiles, particules, texte…), `light.z`, cartes normales facultatives (sinon normale plate), auto-ombrage facultatif, lumières coniques (4.2.0). Aucun pipeline à assigner. Sans effet en rendu Canvas | https://phaser.io/news/2026/05/phaser-4-dynamic-lighting ; recherche web du jour (docs.phaser.io lighting) |
| Coût des lumières | activer l'éclairage change le shader et casse le batching ; l'article conseille de ne l'activer que sur les objets utiles. Nombre max de lumières / limites mobiles : non vérifié (non indiqué) | phaser.io/news/2026/05/phaser-4-dynamic-lighting |
| Particules, tweens, caméras, Arcade/Matter, entrée tactile | présents dans le cœur (liste officielle v4). Détails du tactile multi-points : non vérifié | https://github.com/phaserjs/phaser |
| Mise à l'échelle | Scale Manager : FIT, ENVELOP, RESIZE, EXPAND, NONE ; autoCenter ; `lockOrientation('landscape'/'portrait')` ; plein écran à lancer depuis un `pointerup` ; annulé par navigation/ESC | https://docs.phaser.io/phaser/concepts/scale-manager |
| `pixelArt` / `roundPixels` | non documentés sur la page lue : non vérifié (à tester en pratique) | idem |
| Cible natives | « via outils tiers » (Capacitor, etc.) | https://docs.phaser.io/phaser/getting-started/what-is-phaser |

Alerte : la page de docs Tilemap lue est tronquée (40 000 caractères non lus) ; le chargeur `tilemapTiledJSON` n'a pas été vérifié sur page officielle.

### 1.2 Comparatif

| Critère | Phaser 4.2.1 | PixiJS 8.23.0 | Godot 4.7.2 (export web) | Excalibur 1.0.1 | KAPLAY |
|---|---|---|---|---|---|
| Statut / maturité | Stable, 4.0 depuis 04/2026, MIT | Stable (8.23.0, 11 nov ; année déduite 2026) | Stable (4.7.2, 18/08/2026) | 1.0.0 le 8 nov, 1.0.1 le 13 nov (année non affichée : probablement 2026) | Seule version marquée « Latest » lue : 4000.0.0-alpha.27.1 (12/05/2026) ; version stable : non vérifié |
| Nature | Cadriciel de jeu complet (scènes, tuiles, physique, audio, entrée) | Moteur de rendu seulement (pas de tuiles/audio/scènes de jeu intégrés ; non détaillé ici) | Moteur + éditeur graphique | Moteur de jeu TypeScript | Bibliothèque de jeu simple |
| Taille initiale | ≈1,3 Mo (min, avant compression) | non vérifié | `.wasm` et `.pck` « généralement lourds » ; gzip ≈ ÷4 sur le wasm (chiffre exact : non vérifié) | non vérifié | non vérifié |
| Safari iOS | Moteur WebGL standard : oui, non testé ici | oui (option `safariFontDelay` mentionnée) | Doc officielle : Safari a des problèmes WebGL 2.0 que les autres navigateurs n'ont pas ; Chromium/Firefox recommandés | non vérifié | non vérifié |
| Chrome / Samsung Internet | WebGL, non testé ici | idem | Compat. WebGL 2.0 + WebAssembly requis | non vérifié | non vérifié |
| Fichiers texte sans éditeur graphique | Oui (TS + Tiled JSON). Tiled est un éditeur graphique mais produit du JSON texte | Oui, mais tout le reste est à coder | Scènes `.tscn` en texte, mais flux pensé pour l'éditeur ; C# non exportable en web | Oui | Oui |
| Tests sans écran | Logique en TS pur + Vitest ; rendu via Playwright | idem | Difficile (export + wasm) : non vérifié | idem | idem |
| Lumières 2D | Intégrées (v4) | À coder ou plugin : non vérifié | Intégrées (Compatibility renderer uniquement en web) | non vérifié | non vérifié |
| Contraintes d'en-têtes GitHub Pages | Aucune | Aucune | Export multi-thread exige COOP/COEP (`same-origin` / `require-corp`) ; GitHub Pages ne permet pas de fixer des en-têtes (non vérifié officiellement) ; option PWA = service worker qui les simule ; export mono-thread (défaut depuis 4.3) évite le problème | aucune | aucune |

Sources : https://github.com/pixijs/pixijs/releases ; https://github.com/excaliburjs/Excalibur/releases ; https://github.com/kaplayjs/kaplay/releases ; https://github.com/godotengine/godot/releases ; https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html

Godot (doc officielle) : WebGL 2.0 seulement via le moteur « Compatibility » ; pas de WebGPU ; audio en mode « Sample » par défaut (sans effets) ; `user://` persistant dépend d'IndexedDB (bloqué en navigation privée) ; plein écran et audio exigent un geste utilisateur.

Verdict : Phaser 4 est le seul candidat qui réunit cadriciel complet, tuiles, lumières, TypeScript et poids raisonnable. Godot serait pertinent seulement avec un éditeur graphique et un export natif Android ; non retenu.

## 2. PWA

### 2.1 Conditions d'installation

| Plateforme | Conditions | Source |
|---|---|---|
| Android, Chrome et Samsung Internet | HTTPS (ou localhost) ; manifeste avec `name`/`short_name`, `icons` (192 et 512 px), `start_url`, `display` (`standalone`, `fullscreen`, `minimal-ui`), `prefer_related_applications` absent/faux. Service worker NON requis pour l'installation. Installation en WebAPK (vraie icône) sur appareils avec Google Mobile Services ; Samsung Internet aussi en WebAPK. Invite `beforeinstallprompt` disponible | https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable |
| Chrome (critères de déclenchement) | utilisateur ayant tapé au moins une fois et passé 30 s sur la page | https://web.dev/articles/install-criteria |
| iPhone | Safari : Partager > « Sur l'écran d'accueil ». Pour s'ouvrir comme une app : manifeste avec `display` = `standalone` ou `fullscreen`. Depuis iOS 16.4, Chrome/Edge/Firefox peuvent aussi proposer l'installation. Pas de `beforeinstallprompt` sur iOS (il faut expliquer le geste dans le jeu). Icônes : manifeste (depuis 15.4) ou `apple-touch-icon` (prioritaire s'il existe) | https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/ ; MDN ci-dessus |

### 2.2 Plein écran et orientation

- Manifeste `display: standalone`/`fullscreen` : plein écran sans barre du navigateur (Android et iOS, voir ci-dessus).
- Membre `orientation` du manifeste : disponibilité limitée, non Baseline ; support exact sur Safari iOS : non vérifié (la table n'a pas chargé). Alternative : `screen.orientation.lock()` ou `scale.lockOrientation()` de Phaser, avec gestion de l'échec. Source : https://developer.mozilla.org/en-US/docs/Web/Manifest/orientation
- Conception défensive recommandée : prévoir un écran « tourne ton téléphone » ou une mise en page tolérant les deux orientations.

### 2.3 Sauvegardes

| Sujet | Fait | Source |
|---|---|---|
| Quota Chrome | jusqu'à 60 % du disque par origine ; en navigation privée ≈5 % | https://web.dev/articles/storage-for-the-web |
| Quota Safari 17+ | navigateur : jusqu'à 60 % du disque par origine, 80 % global ; autres applications : 15 % / 20 % ; `QuotaExceededError` au dépassement | https://webkit.org/blog/14403/updates-to-storage-policy/ |
| Éviction | par défaut « best effort » : effaçable en cas de manque d'espace, origine la moins récemment utilisée d'abord | idem |
| Limite de 7 jours (Safari) | si l'utilisateur n'interagit pas avec le site pendant 7 jours : suppression de IndexedDB, LocalStorage, SessionStorage, caches et service workers. Le domaine d'une app installée sur l'écran d'accueil est EXEMPTÉ | https://webkit.org/tracking-prevention/ |
| Persistance | `navigator.storage.persist()` protège de l'éviction automatique ; sur Safari, l'ouverture comme app écran d'accueil est un facteur d'acceptation, pas une garantie | web.dev + webkit.org/blog/14403 |
| localStorage vs IndexedDB | limites chiffrées de localStorage (≈5 Mo) : non vérifié ; IndexedDB bien plus large. Les deux sont soumis à l'éviction | non vérifié sur page officielle |

Conséquence : sauvegarde dans IndexedDB (ou localStorage pour un petit JSON), demande `persist()`, bouton « Exporter ma sauvegarde » (fichier/texte copiable), et plus tard sauvegarde en ligne (section 7). Un joueur iPhone qui n'a pas installé l'app risque de perdre sa progression après 7 jours sans visite.

### 2.4 Hors ligne

Service worker avec pré-cache des fichiers du jeu (Workbox/vite-plugin-pwa : non vérifié, à confirmer à l'installation). Les service workers exigent HTTPS ou localhost. Le cache peut être effacé par Safari après 7 jours hors app installée (voir ci-dessus).

### 2.5 Son

- Chrome : AudioContext créé avant un geste démarre « suspendu » ; appeler `resume()` après un geste (politique active pour Web Audio depuis Chrome 71). Source : https://developer.chrome.com/blog/autoplay
- iOS Safari : règle équivalente (geste requis) : non vérifié sur page officielle. Phaser gère le déverrouillage ; prévoir un écran « Touche pour commencer ».
- Formats (MDN) : MP3 lu partout (Safari depuis 3.1) ; Vorbis (.ogg) NON lu par Safari ; Opus seulement en CAF sur Safari ; AAC en MP4/m4a recommandé pour Safari (support Safari non précisé sur la page, mais conseillé comme sûr). Choix : fournir `.m4a` (AAC) et `.mp3`, ne pas livrer .ogg seul. Source : https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Audio_codecs

## 3. GitHub Pages

| Point | Fait (source : https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) |
|---|---|
| Taille | site publié ≤ 1 Go ; dépôt source recommandé ≤ 1 Go |
| Trafic | limite « souple » de 100 Go par mois ; erreurs 429 possibles |
| Constructions | limite souple 10 par heure ; ne s'applique pas aux sites publiés par un workflow GitHub Actions personnalisé |
| Déploiement | délai maximal 10 minutes |
| Usage | pas pour un commerce en ligne / SaaS commercial ; pas de données sensibles (mots de passe, cartes) |
| Dépôt public ? | OUI sur compte GitHub Free : « the repository must be public ». Source : https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site |
| Publication | branche + dossier (racine ou `/docs`, Jekyll par défaut) ou workflow GitHub Actions (recommandé avec Vite : construire, téléverser l'artefact, déployer ; environnement `github-pages`). Source : https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site |
| HTTPS | automatique pour `github.io`, option « Enforce HTTPS ». Source : https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https |
| Cache / mise à jour PWA | en-têtes de cache de GitHub Pages et stratégie de mise à jour du service worker : non vérifié. Règle d'ingénierie : noms de fichiers hachés par Vite + service worker qui propose « Nouvelle version, recharger » |
| Sous-chemin | un site de projet vit sous `/<dépôt>/` : régler `base` dans Vite et `start_url`/`scope` du manifeste en conséquence (déduit de la structure documentée ; non vérifié ailleurs) |

Alternatives gratuites :
- Cloudflare Pages (gratuit) : 20 000 fichiers/site, 25 MiB par fichier, 500 builds/mois, 1 build à la fois ; trafic : non indiqué sur la page lue. https://developers.cloudflare.com/pages/platform/limits/
- Netlify (gratuit) : 300 crédits/mois, limite ferme ; déploiement de production 15 crédits, 1 Go de trafic 20 crédits (≈ 20 déploiements ou 15 Go). https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/
- itch.io : ZIP ≤ 1 000 fichiers, 500 Mo décompressé, 200 Mo par fichier, chemins relatifs obligatoires ; sur mobile le jeu s'ouvre dans un iframe en mode « cliquer pour lancer en plein écran » : pas une PWA installable (déduit de l'iframe ; non vérifié). https://itch.io/docs/creators/html5

## 4. Android sans boutique, iPhone

### 4.1 Android

| Option | Ce qu'il faut sur Windows | Résultat | Source |
|---|---|---|---|
| Bubblewrap (TWA) | Node ≥ 18, JDK 17 exactement (déjà installé), outils en ligne de commande Android (chemin sans espace) ; peut tout télécharger au premier lancement ; `bubblewrap doctor` pour vérifier. `init --manifest=<URL>` puis `build` | `app-release-signed.apk` (test) ; clé de signature générée à l'`init` ; fichier Digital Asset Links à publier sur le domaine pour masquer la barre d'adresse | https://github.com/GoogleChromeLabs/bubblewrap/tree/main/packages/cli |
| Capacitor 9 | Node ≥ 24 (OK), Android Studio ≥ 2026.1.4 (installe son propre JDK), SDK Android API ≥ 26 (dernière stable : Android 17, API 37) | APK/AAB natif embarquant le site (hors ligne par construction) | https://capacitorjs.com/docs/getting-started/environment-setup |
| Taille de l'APK | non vérifié |
| Installation chez le propriétaire | activer l'installation depuis des sources inconnues pour le navigateur/gestionnaire de fichiers qui ouvre l'APK : procédure par modèle Samsung non vérifiée |

Nouveauté importante (https://developer.android.com/developer-verification) : depuis le 30/09/2026, les applis installées depuis des magasins participants dans quatre pays (Brésil, Indonésie, Singapour, Thaïlande) sur appareils certifiés doivent avoir un développeur vérifié ; généralisation mondiale prévue en 2027. Google dit que le chargement latéral reste possible (« advanced flow » avec avertissement pour les applis non vérifiées ; ADB toujours possible). Compte « distribution limitée » : gratuit, sans pièce d'identité, jusqu'à 50 appareils autorisés (page https://developer.android.com/developer-verification/guides/limited-distribution.md.txt), exige un compte Google avec validation en deux étapes et un profil de paiement Google. Une ancienne page de blog parlait de 20 appareils : la page officielle actuelle dit 50. Conséquence : une APK à partager avec des amis pourrait nécessiter ce compte à terme ; la PWA évite tout cela.

### 4.2 iPhone

Capacitor iOS : macOS + Xcode + compte développeur Apple requis (Xcode 27.0 minimum, iOS 16+). https://capacitorjs.com/docs/ios . Programme développeur Apple : 99 $ par an. https://developer.apple.com/programs/whats-included/ . Confirmé impossible sans Mac : toute application native iOS. Compte gratuit Apple : limites (expiration à 7 jours) non vérifiées sur page officielle. Seule voie iPhone : la PWA via Safari.

## 5. Tests sans téléphone

| Outil | Fait | Source |
|---|---|---|
| Playwright 1.65 | Windows 11 pris en charge ; Node 22/24/26 ; WebKit 27.2 embarqué ; `npm init playwright@latest` | https://playwright.dev/docs/intro ; https://playwright.dev/docs/release-notes |
| Émulation téléphone | descripteurs `devices['iPhone 13']` : agent utilisateur, taille, `isMobile`, `hasTouch` | https://playwright.dev/docs/emulation |
| WebKit vs vrai Safari | construit depuis la branche principale de WebKit (peut devancer Safari) ; ce n'est pas Safari ; comportement dépendant de la plateforme ; pour la fidélité maximale, macOS recommandé ; Safari de marque non pilotable | https://playwright.dev/docs/browsers |
| WebGL sous WebKit Windows, rendu sans carte graphique (SwiftShader) | non vérifié : à tester ; contrainte du propriétaire : ne rien lancer qui sollicite le GPU |
| Vitest 5.1.2 (stable, 25/11 ; année non affichée) | tests de la logique en TS pur sans navigateur | https://github.com/vitest-dev/vitest/releases |
| Vite 8 (8.4.1) | https://vite.dev/blog |

Test sur le vrai téléphone depuis le PC : serveur Vite sur le réseau local (`--host`) ouvre le jeu en HTTP via l'adresse IP du PC. Les pages ne sont des contextes sécurisés qu'en HTTPS ou localhost (MDN, voir 2.1) : en HTTP sur IP locale, pas de service worker ni d'installation PWA ; le rendu et le tactile se testent quand même. Pour tester la PWA complète : déployer en préproduction sur GitHub Pages (HTTPS) ou tunnel HTTPS (non vérifié). Pare-feu Windows et même réseau Wi-Fi à prévoir (non vérifié).

## 6. Performance (repères)

Aucune source officielle lue sur ces chiffres : tout ce qui suit est non vérifié sauf mention.
- Vérifié : Phaser 4 fournit TilemapGPULayer (couche en un quad) et SpriteGPULayer (un appel de rendu) ; l'éclairage casse le batching (https://github.com/phaserjs/phaser ; phaser.io/news/2026/05/phaser-4-dynamic-lighting).
- Vérifié (Android) : OpenGL ES 3.0 garanti sur appareils qui l'implémentent ; ETC2/ASTC dépendent de l'appareil (https://developer.android.com/develop/ui/views/graphics/opengl/about-opengl). Donc pour du pixel art : PNG non compressés en atlas, pas de textures compressées.
- Règles d'ingénierie à valider sur un téléphone moyen : atlas ≤ 2048×2048 (limite sûre sur mobiles), peu d'atlas ; résolution logique basse (ex. 320×180 ou 360×640) agrandie par facteur ENTIER (sinon pixels flous/irréguliers) ; éclairage limité à une couche + quelques lumières ; 60 images/s plafonnées ; couper la boucle de rendu quand l'onglet est caché.
- Batterie : mesure impossible sans appareil ; options : limiter à 30 images/s dans les menus, éviter les animations continues invisibles.
- Mesurer : compteur d'images et temps de trame dans une page de debug ; Playwright ne remplace pas le test sur téléphone.

## 7. Sauvegarde en ligne gratuite (Supabase)

Source : https://supabase.com/pricing (plan gratuit)
- Base de données 500 Mo par projet (CPU partagé, 500 Mo de RAM).
- 50 000 utilisateurs actifs par mois ; 5 Go de trafic sortant ; stockage de fichiers 1 Go (50 Mo max par fichier).
- Deux projets actifs maximum.
- Piège : un projet gratuit est mis en pause après une semaine d'inactivité (pas de sauvegarde en ligne fiable si personne ne joue).
- Authentification, règles de sécurité par ligne et conformité (mineurs/données) : non vérifié ; à étudier avant de collecter des comptes d'amis.

## Pièges connus

- Safari efface IndexedDB/localStorage/caches/service worker après 7 jours sans visite (sauf app installée) : exporter la sauvegarde.
- iOS n'a pas d'invite d'installation : expliquer « Partager > Sur l'écran d'accueil » dans le jeu.
- Son bloqué jusqu'au premier toucher : écran « Touche pour commencer ».
- .ogg (Vorbis) ne joue pas sur Safari : fournir .m4a et .mp3.
- Éclairage Phaser 4 = batching cassé : n'allumer que l'utile, tester sur téléphone moyen.
- Tiled : les « collections d'images » ne sont pas lues par Phaser ; un seul tileset-image par couche.
- Les groupes de couches Tiled sont aplatis et renommés `Groupe/Couche`.
- Phaser min.js ≈ 1,3 Mo : prévoir un écran de chargement et le pré-cache hors ligne.
- GitHub Pages impose un dépôt PUBLIC en compte gratuit : aucun secret ni asset sous licence dans le dépôt.
- Site de projet sous `/<dépôt>/` : régler `base` Vite, `start_url` et `scope` du manifeste.
- Pas de service worker en HTTP sur IP locale : tester la PWA sur l'adresse HTTPS déployée.
- WebKit de Playwright n'est pas Safari ; WebGL/rendu : valider sur un vrai iPhone.
- Godot web : COOP/COEP requis en multi-thread, impossibles à fixer sur GitHub Pages sans astuce service worker.
- Android : vérification des développeurs (30/09/2026, élargie en 2027) peut compliquer le partage d'APK.
- Capacitor 9 exige Node 24 et Android Studio 2026.1.4+ (installation lourde, SDK) ; Bubblewrap exige JDK 17 exactement.
- iPhone natif : impossible sans Mac ni compte Apple (99 $/an).
- Supabase gratuit : pause après une semaine d'inactivité.
- Chrome n'installe en WebAPK que sur appareils avec Google Mobile Services (sinon simple raccourci).
- Plein écran Phaser : à déclencher depuis un `pointerup`, annulé par navigation/ESC.
- Orientation par manifeste mal supportée : verrouillage à l'exécution avec repli.
