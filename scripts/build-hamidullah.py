"""Génère public/data/hamidullah.json : traduction française complète de
Muhammad Hamidullah (QuranEnc, french_hameedullah), pour la recherche en français.

Source : dépôt fawazahmed0/quran-api, édition « fra-muhammadhameedu »
(copie de https://quranenc.com/en/browse/french_hameedullah). Texte inchangé.
"""
import json
import urllib.request
from pathlib import Path

URL = "https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/fra-muhammadhameedu.min.json"
OUT = Path(__file__).resolve().parent.parent / "public" / "data" / "hamidullah.json"

with urllib.request.urlopen(URL) as r:
    data = json.load(r)["quran"]

verses = [[f"{v['chapter']}:{v['verse']}", v["text"]] for v in data]
assert len(verses) == 6236, len(verses)
OUT.write_text(
    json.dumps(
        {"src": "Muhammad Hamidullah — QuranEnc (french_hameedullah), via fawazahmed0/quran-api", "verses": verses},
        ensure_ascii=False,
        separators=(",", ":"),
    ),
    encoding="utf-8",
)
print(OUT, len(verses))
