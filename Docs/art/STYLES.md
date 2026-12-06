# Propositions de style, 2026-12-06

Génération : stabilityai/stable-diffusion-xl-base-1.0 (fp16, licence CreativeML OpenRAIL++-M, usage commercial permis), en local sur la RTX 4070, 768x1344, 28 pas, guidance 7, diffusers. FLUX.1-schnell via l'API Hugging Face a été tenté d'abord : refusé (HTTP 402, crédits payants requis ; l'ancien point hf-inference est retiré). Environnement hors dépôt : Desktop/Code/_ia_locale.

Scène commune : a young boy with a small lantern on a path in a dark forest, a small glowing ember fox beside him, warm village lights far away, high angle view looking down, vertical.
Négatif : text, watermark, logo, blurry, deformed, extra limbs, ugly, photo, multiple heroes, realistic, photo.

Préfixes de style (seed 4 retenue ; seeds 3 écartées ; un premier tour, seeds 1 et 2, avec des prompts trop proches, a été jeté : tout sortait orange et semblable) :
- peint : (gouache and watercolor children's book illustration:1.4), visible brush strokes, rough paper grain, muted earthy palette
- dessin : (modern 2D cartoon animation frame:1.4), thick clean black outlines, flat vivid saturated colors, teal and magenta and orange, cel shaded
- pixel : (pixel art:1.6), (16-bit game screenshot:1.3), chunky visible pixels, limited palette, dithering, isometric RPG
- diorama : (3D render of a miniature toy diorama:1.4), clay and plastic materials, soft studio lighting, tilt shift
- papier : (layered paper cut art:1.5), flat colored paper sheets stacked with soft shadows, craft paper texture, cream and deep blue and red
- neon : (minimalist vector art:1.4), pure black background, few simple glowing neon shapes, cyan and violet and orange glow lines

Limites honnêtes : SDXL ne tient ni le vrai pixel art 64 px, ni une cohérence de personnage d'une image à l'autre ; ces images indiquent une ambiance, pas un style livrable. Les images sont des sorties de modèle (pas de droit d'auteur tiers connu).
