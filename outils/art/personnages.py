"""Dessine les personnages (originaux) en 16x16, 4 directions, 3 images (repos, pas A, pas B).
Les couleurs sont des noms de palette ; le contour est ajouté par palette.contour (un seul contour pour tous).
Usage : python -I personnages.py <dossier de sortie>"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
from palette import rgb, contour

DIRS = ["bas", "haut", "gauche", "droite"]

class Toile:
    def __init__(s): s.p = {}
    def px(s, x, y, c):
        if 0 <= x < 16 and 0 <= y < 16: s.p[(x, y)] = c
    def rect(s, x, y, w, h, c):
        for j in range(h):
            for i in range(w): s.px(x+i, y+j, c)
    def image(s):
        im = Image.new("RGBA", (16, 16), (0, 0, 0, 0)); q = im.load()
        for (x, y), c in s.p.items(): q[x, y] = rgb(c) + (255,)
        return contour(im)

# Gabarit : tête 6x5, torse, jambes. spec = dict ; décors par personnage plus bas.
def corps(d, f, sp):
    t = Toile(); h0 = sp.get("h0", 3); tl = sp.get("tl", 4); tw = sp.get("tw", 6)
    x0 = 8 - tw//2; yt = h0 + 5; yl = yt + tl
    peau, cheveux, haut = sp.get("peau", "chair_c"), sp.get("cheveux", "brun_f"), sp["haut"]
    bas = sp.get("bas", "ardoise_f"); pied = sp.get("pied", "brun_f"); long_ = sp.get("robe", False)
    bob = 1 if f else 0
    lat = d in ("gauche", "droite")
    # jambes / robe
    if long_:
        t.rect(x0-1, yl, tw+2, 15-yl, haut)
        if f: t.px(x0-1, 14, haut)  # ourlet qui bat
        t.rect(x0+1, 14, 2, 1, pied) if False else None
    else:
        ll = 15 - yl - 1
        if lat:
            a = 1 if f == 1 else 0; b = 1 if f == 2 else 0
            t.rect(6, yl, 2, ll - a, bas); t.rect(8, yl, 2, ll - b, bas)
            t.rect(6, yl+ll-a, 2, 1, pied); t.rect(8, yl+ll-b, 2, 1, pied)
        else:
            a = 1 if f == 1 else 0; b = 1 if f == 2 else 0
            t.rect(x0+1, yl, 2, ll - a, bas); t.rect(x0+tw-3, yl, 2, ll - b, bas)
            t.rect(x0+1, yl+ll-a, 2, 1, pied); t.rect(x0+tw-3, yl+ll-b, 2, 1, pied)
    # torse
    if lat:
        t.rect(6, yt, 5, tl, haut); t.rect(7, yt+1, 2, max(1, tl-2), sp.get("haut_o", haut))
        t.rect(7, yt+1, 2, 2, sp.get("bras", haut)); 
    else:
        t.rect(x0, yt, tw, tl, haut)
        t.rect(x0-1, yt+1, 1, tl-1, sp.get("bras", haut)); t.rect(x0+tw, yt+1, 1, tl-1, sp.get("bras", haut))
        t.px(x0-1, yt+tl, peau); t.px(x0+tw, yt+tl, peau)
    # tête
    if lat:
        t.rect(6, h0, 5, 5, peau)
    else:
        t.rect(5, h0, 6, 5, peau)
    return t, dict(tl=tl, h0=h0, yt=yt, yl=yl, x0=x0, tw=tw, lat=lat)

def visage(t, d, g, sp):
    h0 = g["h0"]; oeil = sp.get("oeil", "contour")
    if d == "bas":
        t.px(6, h0+3, oeil); t.px(9, h0+3, oeil)
    elif d == "gauche":
        t.px(6, h0+3, oeil)
    elif d == "droite":
        t.px(9, h0+3, oeil)

def cheveux(t, d, g, sp, c):
    h0 = g["h0"]
    if g["lat"]:
        t.rect(6, h0-1, 5, 2, c)
        if d == "gauche": t.rect(9, h0+1, 2, 3, c)
        else: t.rect(6, h0+1, 2, 3, c)
    else:
        t.rect(5, h0-1, 6, 2, c)
        if d == "haut": t.rect(5, h0+1, 6, 4, c)
        else: t.rect(5, h0+1, 1, 2, c); t.rect(10, h0+1, 1, 2, c)

# ---------- décors par personnage ----------
def joueur(t, d, g, f):
    cheveux(t, d, g, {}, "brun_f"); visage(t, d, g, {})
    h0 = g["h0"]; yt = g["yt"]
    t.px(7, yt, "jaune"); t.px(8, yt, "jaune") if d != "haut" else None   # écharpe courte
    # lanterne tenue (la lumière !)
    lx = 12 if d in ("bas", "haut", "droite") else 3
    t.px(lx, yt+4, "jaune"); t.px(lx, yt+3, "lueur"); t.px(lx, yt+2, "contour")
    t.px(lx+(0 if d != "gauche" else 0), yt+5, "planche_f")

def mirabelle(t, d, g, f):
    h0 = g["h0"]
    cheveux(t, d, g, {}, "cuivre"); visage(t, d, g, {})
    # tresses hérissées
    if d in ("bas", "haut"):
        for (x, y) in [(4, h0), (3, h0-1), (11, h0), (12, h0-1)]: t.px(x, y, "cuivre")
    elif d == "gauche": t.px(10, h0-1, "cuivre"); t.px(11, h0-2, "cuivre"); t.px(11, h0, "cuivre")
    else: t.px(5, h0-1, "cuivre"); t.px(4, h0-2, "cuivre"); t.px(4, h0, "cuivre")
    # écharpe orange trop longue, flotte
    yt = g["yt"]
    t.rect(5, yt, 6, 1, "orange")
    if d == "haut" or d == "bas": t.rect(10, yt, 2, 1, "orange"); t.px(11, yt+1, "orange"); t.px(11 if f else 12, yt+2, "orange")
    elif d == "gauche": t.rect(10, yt, 3, 1, "orange"); t.px(12, yt+1+f%2, "orange")
    else: t.rect(3, yt, 3, 1, "orange"); t.px(3, yt+1+f%2, "orange")

def bruyere(t, d, g, f):
    h0 = g["h0"]; yt = g["yt"]
    # capuche gris-rouge
    c = "cape"
    t.rect(4, h0-1, 8, 6, c) if d in ("bas", "haut") else t.rect(5, h0-1, 7 if d == "droite" else 6, 6, c)
    if d == "bas":
        t.rect(6, h0+1, 4, 3, "chair_c")      # visage dans la capuche
        t.px(7, h0+2, "contour"); t.px(9, h0+2, "contour") if False else None
        t.px(6, h0+2, "contour"); t.px(9, h0+2, "contour")
        t.rect(6, h0, 4, 1, "eau_c")           # lunettes de forgeron relevées sur le front
        t.px(6, h0, "gris_c"); t.px(9, h0, "gris_c")
    elif d == "gauche":
        t.rect(6, h0+1, 2, 3, "chair_c"); t.px(6, h0+2, "contour"); t.rect(6, h0, 3, 1, "eau_c")
    elif d == "droite":
        t.rect(9, h0+1, 2, 3, "chair_c"); t.px(10, h0+2, "contour"); t.rect(8, h0, 3, 1, "eau_c")
    else:
        t.rect(5, h0+4, 6, 1, "vin")
    # cape longue sur le torse
    t.rect(g["x0"], yt, g["tw"], g["tl"], "cape"); t.rect(g["x0"]-1, yt+g["tl"]-2, g["tw"]+2, 2, "cape")
    t.rect(g["x0"]+1, yt, 1, g["tl"], "vin"); t.rect(g["x0"]+g["tw"]-2, yt+2, 1, g["tl"]-2, "vin")
    for p in [(4, h0-1), (11, h0-1)]: t.p.pop(p, None)

def aubette(t, d, g, f):
    h0 = g["h0"]; yt = g["yt"]
    # immense fichu blanc, large
    t.rect(3, h0-1, 10, 6, "blanc"); t.rect(4, h0-2, 8, 1, "blanc"); t.rect(3, h0+3, 10, 1, "gris_c")
    t.px(7, h0-3, "jaune"); t.px(8, h0-3, "jaune"); t.px(7, h0-2, "jaune"); t.px(8, h0-2, "jaune")   # pompon
    if d == "bas":
        t.rect(5, h0+1, 6, 3, "chair_c"); t.px(6, h0+2, "contour"); t.px(9, h0+2, "contour")
        t.px(5, h0+3, "corail"); t.px(10, h0+3, "corail")
    elif d == "gauche": t.rect(4, h0+1, 4, 3, "chair_c"); t.px(5, h0+2, "contour"); t.px(4, h0+3, "corail")
    elif d == "droite": t.rect(8, h0+1, 4, 3, "chair_c"); t.px(10, h0+2, "contour"); t.px(11, h0+3, "corail")
    # tablier blanc à croix rouge
    if d == "bas":
        t.rect(5, yt, 6, g["tl"], "cire"); t.px(7, yt+1, "rouge_v"); t.px(8, yt+1, "rouge_v"); t.rect(6, yt+1+1, 4, 1, "rouge_v") if False else None
        t.px(7, yt+2, "rouge_v"); t.px(8, yt+2, "rouge_v"); t.px(6, yt+2, "rouge_v"); t.px(9, yt+2, "rouge_v")
        t.px(7, yt+3, "rouge_v"); t.px(8, yt+3, "rouge_v"); t.px(7, yt+1, "rouge_v"); t.px(8, yt+1, "rouge_v")
    # théière-lanterne fumante
    tx = 13 if d != "gauche" else 2
    t.rect(tx-1, yt+2, 3, 2, "jaune"); t.px(tx+1 if d != "gauche" else tx-1, yt+1, "orange"); t.px(tx, yt+1, "contour") if False else None
    t.px(tx, yt+4, "contour") if False else None
    t.px(tx, 2-(f%2), "gris_c"); t.px(tx+(1 if f%2 else -1), 0 if False else 1, "gris_c")  # fumée

def quinquet(t, d, g, f):
    h0 = g["h0"]; yt = g["yt"]
    cheveux(t, d, g, {}, "nuit"); visage(t, d, g, {})
    # chapeau + enseigne de lampe
    t.rect(4, h0-1, 8, 1, "planche_f"); t.rect(5, h0-2, 6, 1, "planche_f"); t.px(7, h0-3, "jaune"); t.px(8, h0-3, "lueur")
    # hotte monstrueuse de lampes
    if d == "haut":
        t.rect(2, yt-5, 12, 9, "planche"); t.rect(2, yt-5, 12, 1, "planche_f")
        for x, y in [(4, yt-3), (8, yt-3), (11, yt-3), (6, yt), (10, yt+1)]: t.rect(x, y, 2, 2, "jaune"); t.px(x, y, "lueur")
    else:
        t.rect(2, yt-3, 2, 7, "planche"); t.rect(12, yt-3, 2, 7, "planche"); t.rect(3, yt-6, 10, 2, "planche_f")
        for x, y in [(3, yt-6-1), (7, yt-8+1), (11, yt-6-1)]: t.rect(x, y, 2, 2, "jaune"); t.px(x, y, "lueur")
        t.rect(2, yt+2+f%2, 1, 2, "jaune")  # lampe qui pend et tinte
        t.rect(13, yt+2+(1-f%2), 1, 2, "orange")

def cierge(t, d, g, f):
    h0 = g["h0"]; yt = g["yt"]
    cheveux(t, d, g, {}, "gris_c"); visage(t, d, g, {})
    # bonnet de cire qui coule sur une oreille
    t.rect(5, h0-1, 6, 2, "cire"); t.rect(6, h0-2, 4, 1, "cire"); t.px(7, h0-3, "cire_o")
    cote = 5 if d != "droite" else 10
    t.rect(cote, h0+1, 1, 3, "cire"); t.px(cote, h0+4, "lueur") if f % 2 else t.px(cote, h0+3, "lueur") if False else None
    # lanterne éteinte (sombre, froide)
    lx = 12 if d != "gauche" else 3
    t.rect(lx, yt+3, 2, 3, "ardoise_f"); t.px(lx, yt+3, "nuit"); t.px(lx+1, yt+2, "contour"); t.px(lx, yt+2, "contour")
    # ceinture de corde
    if d != "haut": t.rect(g["x0"], yt+3, g["tw"], 1, "cire_o")

PERSOS = {
    "joueur":   (joueur,   dict(haut="eau_f", bras="eau_f", bas="ardoise_f", pied="brun_f")),
    "mirabelle": (mirabelle, dict(h0=5, tl=3, tw=6, haut="feuille", bras="feuille", bas="cire_o", pied="brun_f")),
    "bruyere":  (bruyere,  dict(h0=1, tl=5, tw=6, haut="vin", bras="vin", bas="nuit", pied="contour")),
    "aubette":  (aubette,  dict(h0=3, tl=4, tw=8, haut="cire", bras="cire_o", robe=True, pied="brun_f")),
    "quinquet": (quinquet, dict(h0=4, tl=3, tw=6, haut="planche_f", bras="planche_f", bas="orange", pied="contour")),
    "cierge":   (cierge,   dict(h0=2, tl=7, tw=6, haut="cire", bras="cire", robe=True, pied="cire_o", haut_o="cire_o")),
}

def feuille(nom):
    fn, sp = PERSOS[nom]; out = {}
    for d in DIRS:
        for f in range(3):
            t, g = corps(d, f, sp); fn(t, d, g, f); out[(d, f)] = t.image()
    return out

if __name__ == "__main__":
    sortie = sys.argv[1]; noms = list(PERSOS)
    img = Image.new("RGBA", (12*16, len(noms)*16), (0, 0, 0, 0)); meta = {}
    for r, n in enumerate(noms):
        fr = feuille(n); meta[n] = {}
        for di, d in enumerate(DIRS):
            meta[n][d] = []
            for f in range(3):
                c = di*3 + f; img.alpha_composite(fr[(d, f)], (c*16, r*16)); meta[n][d].append(c + r*12)
    img.save(f"{sortie}/personnages.png")
    json.dump({"taille": 16, "colonnes": 12, "images_par_direction": ["repos", "pas_a", "pas_b"],
               "personnages": meta,
               "note": "index = ligne*12 + colonne ; marche : repos,pas_a,repos,pas_b"},
              open(f"{sortie}/personnages.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
