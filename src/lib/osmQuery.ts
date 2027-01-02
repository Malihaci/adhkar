/** Requête OpenStreetMap (Overpass) commune au téléphone et au serveur. */

/** Lignes compactes : id, nom, latitude, longitude, ville, rue. */
export type MosqueRow = [
  id: string,
  name: string,
  lat: number,
  lon: number,
  city?: string,
  street?: string,
];

export const OVERPASS_SERVERS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];

interface Element {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

/** Lève si le serveur refuse ou répond de façon incomplète. */
export async function askOverpass(
  server: string,
  at: { latitude: number; longitude: number },
  radiusM: number,
  signal: AbortSignal,
): Promise<MosqueRow[]> {
  const query = `[out:json][timeout:10];nwr["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusM},${at.latitude},${at.longitude});out center tags 600;`;
  const res = await fetch(`${server}?data=${encodeURIComponent(query)}`, { signal });
  if (!res.ok) throw new Error(`overpass ${res.status}`);
  const json = (await res.json()) as { elements?: Element[]; remark?: string };
  // Délai dépassé côté serveur : réponse 200, mais incomplète.
  if (json.remark || !json.elements) throw new Error(json.remark ?? "overpass: réponse vide");
  return json.elements.flatMap((e): MosqueRow[] => {
    const lat = e.lat ?? e.center?.lat;
    const lon = e.lon ?? e.center?.lon;
    const t = e.tags ?? {};
    const name = t["name:fr"] ?? t.name ?? t["name:ar"];
    // Sans nom, impossible de savoir de quelle mosquée il s'agit.
    if (lat == null || lon == null || !name) return [];
    const street = [t["addr:housenumber"], t["addr:street"]].filter(Boolean).join(" ");
    return [
      [
        `${e.type}/${e.id}`,
        name,
        Number(lat.toFixed(4)),
        Number(lon.toFixed(4)),
        t["addr:city"],
        street || undefined,
      ],
    ];
  });
}
