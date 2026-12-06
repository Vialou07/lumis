"""Palette commune de Lumis (32 couleurs). Tout ce qui entre dans ressources/images passe par quantifier()."""
from PIL import Image

PALETTE = {
    "contour": "3f2631", "nuit": "262b44", "ardoise_f": "52607c", "ardoise": "5a6988", "gris": "8b9bb4",
    "gris_c": "c0cbdc", "blanc": "ffffff", "brun_f": "763b36", "cuivre": "bd6c4a", "sable": "eaa56c",
    "chair_c": "fcbc8f", "corail": "f28462", "rouge": "c34b35", "rouge_v": "e84537", "orange": "e38628",
    "jaune": "fdbe53", "herbe": "84c669", "herbe_m": "65a556", "feuille": "479f4a", "feuille_f": "2f6b3a",
    "herbe_c": "8bd87d", "eau": "63c5cf", "eau_c": "a6e3e8", "eau_f": "2f7fa0", "planche": "b98b5e",
    "planche_f": "8f673f", "vin": "5b3a52", "cape": "a5788a", "cire": "f0e6c8", "cire_o": "d9c8a0",
    "lueur": "ffe9a8", "violet": "7e4fa0",
}
assert len(PALETTE) <= 32
NOMS = list(PALETTE)
RGB = [tuple(int(h[i:i+2], 16) for i in (0, 2, 4)) for h in PALETTE.values()]

def rgb(nom): return RGB[NOMS.index(nom)]

def plus_proche(c):
    return min(RGB, key=lambda p: (p[0]-c[0])**2 + (p[1]-c[1])**2 + (p[2]-c[2])**2)

def quantifier(img):
    """Ramène chaque pixel opaque à la couleur la plus proche de la palette (alpha tout ou rien)."""
    img = img.convert("RGBA"); out = Image.new("RGBA", img.size, (0, 0, 0, 0))
    px = img.load(); o = out.load(); cache = {}
    for y in range(img.height):
        for x in range(img.width):
            r, g, b, a = px[x, y]
            if a < 128: continue
            if (r, g, b) not in cache: cache[(r, g, b)] = plus_proche((r, g, b))
            o[x, y] = cache[(r, g, b)] + (255,)
    return out

def contour(img, nom="contour"):
    """Contour d'1 px autour des formes opaques (4 voisins), seule façon d'ajouter un contour."""
    img = img.copy(); px = img.load(); w, h = img.size; c = rgb(nom) + (255,)
    add = []
    for y in range(h):
        for x in range(w):
            if px[x, y][3]: continue
            for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):
                nx, ny = x+dx, y+dy
                if 0 <= nx < w and 0 <= ny < h and px[nx, ny][3]: add.append((x, y)); break
    for p in add: px[p] = c
    return img
