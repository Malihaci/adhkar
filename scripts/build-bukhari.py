"""Génère public/data/bukhari.json : Sahih al-Bukhari, texte arabe + traduction française.

Source : dépôt fawazahmed0/hadith-api (éditions ara-bukhari et fra-bukhari).
Traducteur français non identifié dans les métadonnées de la source.
Usage : python3 -I scripts/build-bukhari.py <ara-bukhari.min.json> <fra-bukhari.min.json>
"""
import json
import sys

ara_path, fra_path = sys.argv[1], sys.argv[2]
ara = json.load(open(ara_path, encoding="utf-8"))["hadiths"]
fra = json.load(open(fra_path, encoding="utf-8"))["hadiths"]

out = []
for a, f in zip(ara, fra):
    at, ft = a["text"].strip(), f["text"].strip()
    if at and ft:  # on écarte les entrées vides (titres de section)
        out.append([a["hadithnumber"], at, ft])

with open("public/data/bukhari.json", "w", encoding="utf-8") as fh:
    json.dump({"src": "Sahih al-Bukhari", "hadiths": out}, fh, ensure_ascii=False, separators=(",", ":"))
print("hadiths:", len(out))
