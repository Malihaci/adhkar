/**
 * Mosquées autour d'un lieu — OpenStreetMap (base publique, licence ODbL,
 * attribution affichée). Donne le nom et l'emplacement, jamais les horaires.
 * La position envoyée est arrondie à environ 1 km ; la distance exacte est
 * calculée sur le téléphone.
 */
import { distanceKm, type Position } from "@/lib/myMosques";

export interface OsmMosque extends Position {
  /** Identifiant OpenStreetMap stable, ex. « osm:way/123 ». */
  id: string;
  name: string;
  city?: string;
  street?: string;
  km: number;
}

const SERVERS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];
const RADIUS_M = 12_000;

interface Element {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

/** Les plus proches d'abord. Lève si aucun serveur ne répond. */
export async function fetchMosquesAround(pos: Position): Promise<OsmMosque[]> {
  const at = `${pos.latitude.toFixed(2)},${pos.longitude.toFixed(2)}`;
  const query = `[out:json][timeout:15];nwr["amenity"="place_of_worship"]["religion"="muslim"](around:${RADIUS_M},${at});out center tags 300;`;
  let lastError: unknown;
  for (const server of SERVERS) {
    try {
      const res = await fetch(`${server}?data=${encodeURIComponent(query)}`, {
        signal: AbortSignal.timeout(18_000),
      });
      if (!res.ok) throw new Error(`overpass ${res.status}`);
      const json = (await res.json()) as { elements?: Element[]; remark?: string };
      // Délai dépassé côté serveur : réponse 200 mais incomplète.
      if (json.remark && !json.elements?.length) throw new Error(json.remark);
      return toMosques(json.elements ?? [], pos);
    } catch (e) {
      lastError = e;
    }
  }
  throw lastError;
}

function toMosques(elements: Element[], pos: Position): OsmMosque[] {
  return elements
    .flatMap((e) => {
      const latitude = e.lat ?? e.center?.lat;
      const longitude = e.lon ?? e.center?.lon;
      const name = e.tags?.["name:fr"] ?? e.tags?.name ?? e.tags?.["name:ar"];
      // Sans nom, impossible de savoir de quelle mosquée il s'agit.
      if (latitude == null || longitude == null || !name) return [];
      return [
        {
          id: `osm:${e.type}/${e.id}`,
          name,
          city: e.tags?.["addr:city"],
          street: [e.tags?.["addr:housenumber"], e.tags?.["addr:street"]].filter(Boolean).join(" "),
          latitude,
          longitude,
          km: distanceKm(pos, { latitude, longitude }),
        },
      ];
    })
    .sort((a, b) => a.km - b.km)
    .slice(0, 50);
}
