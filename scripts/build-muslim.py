"""Génère public/data/muslim.json : Sahih Muslim, texte arabe + traduction française.

Source : dépôt fawazahmed0/hadith-api (éditions ara-muslim et fra-muslim).
Chaque entrée : [numéro hadith-api, arabe, français, numéro ʿAbd al-Bāqī]. Le 4e champ
est le champ `arabicnumber` de hadith-api : la numérotation de Muḥammad Fuʾād ʿAbd al-Bāqī
citée dans les livres (ex. « Muslim 1162 »), avec un sous-numéro après le point (1162.01)
quand plusieurs versions se suivent ; vide pour l'introduction (non numérotée).
Tout le recueil de Muslim est authentique (ṣaḥīḥ) ; on écarte les entrées sans texte
arabe ou sans traduction (titres de chapitres). Traducteur français non identifié.
Usage : python3 -I scripts/build-muslim.py <ara-muslim.min.json> <fra-muslim.min.json>
"""
import json
import sys

ara_path, fra_path = sys.argv[1], sys.argv[2]
ara = json.load(open(ara_path, encoding="utf-8"))["hadiths"]
fra = json.load(open(fra_path, encoding="utf-8"))["hadiths"]
assert len(ara) == len(fra), "éditions de longueurs différentes"

out = []
for a, f in zip(ara, fra):
    assert a["hadithnumber"] == f["hadithnumber"], "numéros non alignés"
    at, ft = a["text"].strip(), f["text"].strip()
    if at and ft:
        out.append([a["hadithnumber"], at, ft, str(a.get("arabicnumber") or "")])

with open("public/data/muslim.json", "w", encoding="utf-8") as fh:
    json.dump({"src": "Sahih Muslim", "ref": "4e champ : numéro de Muḥammad Fuʾād ʿAbd al-Bāqī (arabicnumber de hadith-api ; vide pour l'introduction)", "hadiths": out}, fh, ensure_ascii=False, separators=(",", ":"))
print("hadiths:", len(out))
