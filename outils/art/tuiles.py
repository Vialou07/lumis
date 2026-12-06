"""Construit ressources/images/tuiles.png + tuiles.json depuis les archives Kenney (CC0).
import os; sys_path_ok = None
Usage : python -I tuiles.py <dossier tiny-town> <dossier roguelike-rpg> <dossier de sortie>"""
import sys, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
from palette import quantifier

tt_dir, rr_dir, sortie = sys.argv[1:4]
TT = Image.open(f"{tt_dir}/Tilemap/tilemap_packed.png").convert("RGBA")      # pas de 16
RR = Image.open(f"{rr_dir}/Spritesheet/roguelikeSheet_transparent.png").convert("RGBA")  # pas de 17

def tt(c, r): return TT.crop((c*16, r*16, c*16+16, r*16+16))
def rr(c, r): return RR.crop((c*17, r*17, c*17+16, r*17+16))

def sur_herbe(t):
    """Les objets restent transparents : ils se posent sur un calque au-dessus du sol (herbe, herbe_sombre...)."""
    return t

# nom -> image 16x16. L'ordre fixe l'index.
T = {}
T["herbe"] = tt(0, 0); T["herbe_2"] = tt(1, 0); T["herbe_fleurs"] = tt(2, 0)
T["chemin"] = tt(1, 2)
def recolore(img, table):
    img = img.copy(); px = img.load()
    for y in range(16):
        for x in range(16):
            r, g, b, a = px[x, y]
            if a and (r, g, b) in table: px[x, y] = table[(r, g, b)] + (a,)
    return img
SOMBRE = {(0x84,0xc6,0x69): (0x65,0xa5,0x56), (0x65,0xa5,0x56): (0x47,0x9f,0x4a), (0x8b,0xd8,0x7d): (0x65,0xa5,0x56)}
T["herbe_sombre"] = recolore(tt(0, 0), SOMBRE); T["herbe_sombre_2"] = recolore(tt(1, 0), SOMBRE)
for nom, (c, r) in {"chemin_nw":(0,1),"chemin_n":(1,1),"chemin_ne":(2,1),"chemin_w":(0,2),"chemin_e":(2,2),
                    "chemin_sw":(0,3),"chemin_s":(1,3),"chemin_se":(2,3)}.items(): T[nom] = tt(c, r)
T["chemin_herbe"] = tt(3, 3); T["pave"] = tt(7, 3)
# objets (fond transparent, à poser sur un sol)
T["arbre"] = sur_herbe(tt(4, 2)); T["arbre_jaune"] = sur_herbe(tt(3, 2))
T["arbre_grand_h"] = sur_herbe(tt(4, 0)); T["arbre_grand_b"] = sur_herbe(tt(4, 1))
T["arbre_jaune_h"] = sur_herbe(tt(3, 0)); T["arbre_jaune_b"] = sur_herbe(tt(3, 1))
T["buisson"] = sur_herbe(tt(5, 0)); T["pousse"] = sur_herbe(tt(5, 1)); T["champignon"] = sur_herbe(tt(5, 2))
T["foret_dense"] = sur_herbe(tt(7, 1))
# eau (Roguelike) : l'herbe du pack est ramenée par la palette
T["eau"] = rr(0, 0)
for nom, (c, r) in {"rive_nw":(2,0),"rive_n":(3,0),"rive_ne":(4,0),"rive_w":(2,1),"rive_e":(4,1),
                    "rive_sw":(2,2),"rive_s":(3,2),"rive_se":(4,2)}.items(): T[nom] = rr(c, r)
# bâtiments
T["toit_bleu"] = tt(1, 4); T["toit_bleu_cheminee"] = tt(3, 4); T["toit_bleu_pignon"] = tt(3, 5)
T["toit_rouge"] = tt(5, 4); T["toit_rouge_cheminee"] = tt(7, 4); T["toit_rouge_pignon"] = tt(7, 5)
T["mur"] = tt(1, 6); T["mur_bord"] = tt(0, 6); T["porte"] = tt(2, 6); T["fenetre"] = tt(0, 7)
T["porte_bois"] = tt(1, 7); T["mur_pierre"] = tt(5, 6); T["porte_pierre"] = tt(6, 6)
T["mur_fenetre_pierre"] = tt(4, 7)
T["rempart"] = tt(1, 8); T["rempart_haut"] = tt(4, 8); T["arche"] = tt(3, 9)
# mobilier extérieur
T["cloture_h"] = sur_herbe(tt(9, 6)); T["cloture_g"] = sur_herbe(tt(8, 6)); T["cloture_d"] = sur_herbe(tt(10, 6)); T["cloture_v"] = sur_herbe(tt(11, 4)); T["enseigne"] = sur_herbe(tt(11, 6))
T["tonneau"] = sur_herbe(tt(10, 10)); T["seau"] = sur_herbe(tt(11, 10)); T["puits"] = sur_herbe(tt(8, 8))
T["ruche"] = sur_herbe(tt(10, 7)); T["panneau_quete"] = sur_herbe(tt(9, 4)); T["caisse"] = sur_herbe(tt(11, 8))
T["buche"] = sur_herbe(tt(10, 8))
# intérieur
T["sol_interieur"] = rr(5, 3); T["sol_pierre"] = tt(1, 9); T["sol_clair"] = rr(1, 26)
T["table"] = rr(20, 6); T["table_2"] = rr(21, 6); T["table_3"] = rr(22, 6)
T["chaise"] = rr(21, 2); T["chaise_g"] = rr(22, 2); T["lit"] = rr(26, 2); T["lit_2"] = rr(27, 2)
T["armoire_h"] = rr(28, 3); T["armoire_b"] = rr(28, 4); T["commode"] = rr(24, 6); T["buffet"] = rr(28, 2)
T["chandelier"] = rr(20, 8); T["bougie"] = rr(20, 7); T["miroir"] = rr(23, 7); T["horloge"] = rr(26, 8)
T["cheminee"] = rr(54, 8); T["cheminee_2"] = rr(55, 8); T["coffre"] = rr(37, 9)
T["tapis"] = rr(2, 25)

noms = list(T)
cols = 12; rows = (len(noms) + cols - 1) // cols
planche = Image.new("RGBA", (cols*16, rows*16), (0, 0, 0, 0))
index = {}
for i, n in enumerate(noms):
    t = quantifier(T[n]); planche.alpha_composite(t, ((i % cols)*16, (i // cols)*16)); index[n] = i
planche.save(f"{sortie}/tuiles.png")
json.dump({"taille": 16, "colonnes": cols, "lignes": rows, "tuiles": index,
           "bloquant": ["arbre","arbre_jaune","arbre_grand_h","arbre_grand_b","arbre_jaune_h","arbre_jaune_b","buisson",
                        "foret_dense","eau","rive_nw","rive_n","rive_ne","rive_w","rive_e","rive_sw","rive_s","rive_se",
                        "toit_bleu","toit_bleu_cheminee","toit_bleu_pignon","toit_rouge","toit_rouge_cheminee","toit_rouge_pignon",
                        "mur","mur_bord","fenetre","porte_bois","mur_pierre","porte_pierre","mur_fenetre_pierre","rempart",
                        "rempart_haut","arche","cloture_h","cloture_g","cloture_d","cloture_v","enseigne","tonneau","seau","puits","ruche",
                        "panneau_quete","caisse","buche","table","table_2","table_3","lit","lit_2","armoire_h","armoire_b",
                        "commode","buffet","chandelier","miroir","horloge","cheminee","cheminee_2","coffre"],
           "note": "calques : sol = herbe*, chemin*, pave, eau, sol_* (pleins) ; le reste a un fond transparent et se pose au-dessus. porte = ouverture praticable (entrée) ; les noms hors bloquant sont praticables"},
          open(f"{sortie}/tuiles.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(noms), "tuiles")
