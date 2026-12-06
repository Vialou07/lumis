"""Compose les planches de contrôle : scène sous-bois + entrée de village (20x12), intérieur (9x6), personnages.
Usage : python -I planche.py <dossier ressources/images>"""
import sys, os, json, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image

dossier = sys.argv[1]
TJ = json.load(open(f"{dossier}/tuiles.json", encoding="utf-8")); PJ = json.load(open(f"{dossier}/personnages.json", encoding="utf-8"))
TP = Image.open(f"{dossier}/tuiles.png").convert("RGBA"); PP = Image.open(f"{dossier}/personnages.png").convert("RGBA")
def tuile(n):
    i = TJ["tuiles"][n]; c = TJ["colonnes"]; return TP.crop(((i % c)*16, (i//c)*16, (i % c)*16+16, (i//c)*16+16))
def perso(n, d="bas", f=0):
    i = PJ["personnages"][n][d][f]; return PP.crop(((i % 12)*16, (i//12)*16, (i % 12)*16+16, (i//12)*16+16))

class Scene:
    def __init__(s, w, h): s.w, s.h = w, h; s.im = Image.new("RGBA", (w*16, h*16), (0, 0, 0, 255))
    def poser(s, n, c, r, dy=0): s.im.alpha_composite(tuile(n), (c*16, r*16+dy))
    def perso(s, n, c, r, d="bas", dy=0):
        s.im.alpha_composite(perso(n, d), (c*16, r*16+dy))
    def sauver(s, nom, k=3): s.im.resize((s.w*16*k, s.h*16*k), Image.NEAREST).save(f"{dossier}/{nom}")

def maison(sc, c, r, toit, porte_col=1):
    sc.poser(toit, c, r); sc.poser(toit, c+1, r); sc.poser(toit+"_cheminee", c+2, r)
    sc.poser(toit, c, r+1); sc.poser(toit+"_pignon", c+1, r+1); sc.poser(toit, c+2, r+1)
    sc.poser("mur", c, r+2); sc.poser("porte", c+1, r+2); sc.poser("fenetre", c+2, r+2)

def scene_village():
    rnd = random.Random(7); sc = Scene(20, 12)
    for r in range(12):
        for c in range(20):
            v = rnd.random(); sc.poser("herbe_fleurs" if v < .06 else "herbe_2" if v < .35 else "herbe", c, r)
    # sous-bois : sol sombre qui s'éclaircit vers le village
    for r in range(12):
        for c in range(0, 10):
            if c <= 8 or (c + r) % 2: sc.poser("herbe_sombre_2" if rnd.random() < .3 else "herbe_sombre", c, r)
    # chemin : de la lisière à l'entrée du village
    for c in range(0, 9): sc.poser("chemin_n", c, 8); sc.poser("chemin_s", c, 9)
    for c in range(9, 15): sc.poser("pave", c, 8)
    for r in range(5, 8): sc.poser("pave", 14, r)
    for c in range(14, 18): sc.poser("pave", c, 9)
    # sous-bois dense : arbres décalés, grands arbres au fond
    libre = lambda c, r: not (7 <= r <= 10 and c <= 9) and not (c == 9 and r in (6, 11))
    taken = set()
    for r in range(0, 12):
        for c in range(0, 10):
            if (c, r) in taken or not libre(c, r): continue
            v = rnd.random()
            if r < 11 and (c, r+1) not in taken and libre(c, r+1) and v < .28 and r not in (6,):
                n = "arbre_jaune" if rnd.random() < .12 else "arbre_grand"
                sc.poser(n + "_h", c, r); sc.poser(n + "_b", c, r+1); taken |= {(c, r), (c, r+1)}
            elif v < .62: sc.poser("arbre" if rnd.random() < .75 else "arbre_jaune", c, r); taken.add((c, r))
            elif v < .74: sc.poser("buisson", c, r); taken.add((c, r))
            elif v < .80: sc.poser("champignon", c, r); taken.add((c, r))
            elif v < .85: sc.poser("pousse", c, r); taken.add((c, r))
    for c in range(0, 9):
        for r in (7, 10):
            v = rnd.random()
            if v < .22: sc.poser(["buisson", "pousse", "champignon"][int(v*100) % 3], c, r)
    # village
    for dr, (a, b) in enumerate([(0, 0)]): pass
    for dc, n in enumerate(["rive_nw","rive_n","rive_ne"]): sc.poser(n, 10+dc, 0)
    for dc, n in enumerate(["rive_w","eau","rive_e"]): sc.poser(n, 10+dc, 1)
    for dc, n in enumerate(["rive_sw","rive_s","rive_se"]): sc.poser(n, 10+dc, 2)
    maison(sc, 13, 2, "toit_bleu")
    maison(sc, 16, 6, "toit_rouge")
    sc.poser("cloture_g", 16, 10); sc.poser("cloture_h", 17, 10); sc.poser("cloture_d", 18, 10)
    sc.poser("puits", 11, 5); sc.poser("enseigne", 12, 7); sc.poser("tonneau", 13, 9); sc.poser("tonneau", 12, 10)
    sc.poser("caisse", 12, 3); sc.poser("panneau_quete", 15, 6) if False else None
    sc.poser("ruche", 19, 4); sc.poser("arbre_jaune", 19, 11); sc.poser("arbre", 18, 2); sc.poser("arbre_jaune", 19, 1)
    sc.poser("buisson", 11, 7); sc.poser("herbe_fleurs", 15, 8); sc.poser("herbe_fleurs", 13, 6)
    # personnages
    sc.perso("cierge", 3, 8, "droite", dy=0)          # veilleur à la lisière, lanterne éteinte
    sc.perso("joueur", 6, 8, "droite")
    sc.perso("bruyere", 9, 9, "gauche")          # rivale, croise le chemin
    sc.perso("quinquet", 11, 8, "gauche")
    sc.perso("mirabelle", 12, 3, "bas", dy=-5)    # perchée sur la caisse
    sc.perso("aubette", 15, 9, "bas")            # devant sa porte
    sc.sauver("planche.png", 3)

def scene_interieur():
    sc = Scene(9, 6)
    for r in range(6):
        for c in range(9): sc.poser("sol_interieur", c, r)
    for c in range(9): sc.poser("mur", c, 0)
    sc.poser("fenetre", 2, 0); sc.poser("fenetre", 6, 0)
    sc.poser("cheminee", 4, 0)
    sc.poser("armoire_h", 0, 1); sc.poser("armoire_b", 0, 2); sc.poser("lit", 8, 1); sc.poser("lit_2", 8, 2)
    sc.poser("table", 3, 3); sc.poser("table_2", 4, 3); sc.poser("table_3", 5, 3)
    sc.poser("chaise", 3, 4); sc.poser("chaise_g", 5, 4); sc.poser("chandelier", 4, 2) if False else None
    sc.poser("tonneau", 1, 5) if False else None; sc.poser("coffre", 1, 4); sc.poser("horloge", 7, 1)
    sc.poser("porte", 4, 5) if False else None
    sc.perso("aubette", 2, 2, "bas"); sc.perso("joueur", 4, 5, "haut")
    sc.sauver("planche_interieur.png", 4)

if __name__ == "__main__":
    scene_village(); scene_interieur()
