"""Génère src/data/mosques-france.ts depuis des extraits Overpass (OpenStreetMap).

Usage : python3 -I scripts/build-mosques-france.py DOSSIER
DOSSIER contient un JSON par zone de BOXES (requête : amenity=place_of_worship,
religion=muslim, « out center tags »).
"""
import json
import pathlib
import sys

BOXES = {
    "idf": (48.1, 1.4, 49.3, 3.6),
    "nord": (49.3, 1.4, 51.2, 4.3),
    "ouest": (46.9, -5.2, 51.0, 1.4),
    "centre": (46.0, 1.4, 48.1, 3.6),
    "nordest": (47.3, 3.6, 50.3, 8.3),
    "rhone": (44.9, 3.6, 47.3, 7.2),
    "sudest": (41.3, 3.6, 44.9, 9.7),
    "sudouest": (42.3, -1.9, 46.0, 3.6),
    "vendee": (46.0, -2.6, 46.9, 1.4),
}
folder = pathlib.Path(sys.argv[1])
rows, boxes, date = {}, [], ""
for zone, box in BOXES.items():
    file = folder / f"{zone}.json"
    if not file.exists():
        print("zone absente :", zone)
        continue
    data = json.loads(file.read_text())
    boxes.append(box)
    date = max(date, data["osm3s"]["timestamp_osm_base"][:10])
    for e in data["elements"]:
        t, at = e.get("tags", {}), e.get("center") or e
        name = t.get("name:fr") or t.get("name") or t.get("name:ar")
        if not name:
            continue
        street = " ".join(filter(None, [t.get("addr:housenumber"), t.get("addr:street")]))
        rows[f"{e['type']}/{e['id']}"] = [
            name.strip(), round(at["lat"], 4), round(at["lon"], 4), t.get("addr:city", ""), street,
        ]
lines = []
for key, row in sorted(rows.items(), key=lambda r: (-r[1][1], r[1][2])):
    values = [key, *row]
    while values[-1] == "":
        values.pop()
    lines.append("  " + json.dumps(values, ensure_ascii=False) + ",")
out = pathlib.Path(__file__).parent.parent / "src/data/mosques-france.ts"
out.write_text(
    "/**\n"
    f" * Mosquées de France (nom et lieu seulement) — OpenStreetMap, {date}.\n"
    " * © les contributeurs d'OpenStreetMap, licence ODbL. Généré par\n"
    " * scripts/build-mosques-france.py : ne pas modifier à la main.\n */\n"
    'import type { MosqueRow } from "@/lib/osmQuery";\n\n'
    "/** Zones entièrement couvertes : [sud, ouest, nord, est]. */\n"
    "export const FRANCE_BOXES: [number, number, number, number][] = [\n"
    + "".join(f"  [{', '.join(map(str, b))}],\n" for b in boxes)
    + "];\n\n// prettier-ignore\nexport const FRANCE_MOSQUES: MosqueRow[] = [\n" + "\n".join(lines) + "\n];\n"
)
print(len(rows), "mosquées,", out.stat().st_size // 1024, "Ko")
