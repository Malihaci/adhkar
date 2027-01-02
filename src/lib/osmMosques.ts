/**
 * Mosquées autour d'un lieu — OpenStreetMap (base publique, licence ODbL,
 * attribution affichée). Donne le nom et l'emplacement, jamais les horaires.
 * La plus grande partie de la France : liste dans l'application, rien n'est
 * envoyé. Ailleurs : notre serveur, avec une position arrondie à environ 10 km.
 */
import { distanceKm, type Position } from "@/lib/myMosques";
import { plainName } from "@/lib/mosqueCalc";
import { OVERPASS_SERVERS, askOverpass, type MosqueRow } from "@/lib/osmQuery";
import { readJSON, writeJSON } from "@/lib/storage";

export interface OsmMosque extends Position {
  /** Identifiant OpenStreetMap stable, ex. « osm:way/123 ». */
  id: string;
  name: string;
  city?: string;
  street?: string;
  km: number;
}

const RADIUS_KM = 12;

type LocalMosque = Omit<OsmMosque, "km">;

let france: Promise<{ covers: (p: Position) => boolean; list: LocalMosque[] }> | undefined;
/** Chargée une fois, à la demande. */
function loadFrance() {
  return (france ??= import("@/data/mosques-france").then(({ FRANCE_BOXES, FRANCE_MOSQUES }) => ({
    covers: (p) =>
      FRANCE_BOXES.some(
        ([s, w, n, e]) =>
          p.latitude >= s && p.latitude <= n && p.longitude >= w && p.longitude <= e,
      ),
    list: FRANCE_MOSQUES.map(fromRow),
  })));
}

const fromRow = ([id, name, latitude, longitude, city, street]: MosqueRow): LocalMosque => ({
  id: `osm:${id}`,
  name,
  latitude,
  longitude,
  // `null` : case vide une fois passée par le réseau.
  city: city ?? undefined,
  street: street ?? undefined,
});

/** Mosquées de France dont le nom contient le texte. */
export async function searchMosquesByName(text: string): Promise<LocalMosque[]> {
  const wanted = plainName(text);
  if (wanted.length < 4) return [];
  const { list } = await loadFrance();
  return list.filter((m) => plainName(`${m.name} ${m.city ?? ""}`).includes(wanted)).slice(0, 5);
}

const CACHE_KEY = "adhkar:osm-mosques";
const CACHE_MS = 30 * 86_400_000;
const CACHE_PLACES = 8;
type Cache = Record<string, { at: number; rows?: MosqueRow[] }>;

/** Notre serveur d'abord (il garde les listes) ; en panne, OpenStreetMap en direct. */
async function fetchRows(latitude: number, longitude: number): Promise<MosqueRow[]> {
  try {
    const res = await fetch(`/api/mosques-around?lat=${latitude}&lon=${longitude}`, {
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) throw new Error(`mosques-around ${res.status}`);
    return ((await res.json()) as { mosques: MosqueRow[] }).mosques;
  } catch {
    const ask = (server: string) =>
      askOverpass(server, { latitude, longitude }, 20_000, AbortSignal.timeout(10_000));
    return await Promise.any(OVERPASS_SERVERS.map(ask));
  }
}

/**
 * Les plus proches d'abord. Ailleurs qu'en zone intégrée, la liste trouvée est
 * gardée 30 jours, et ressert plus ancienne si rien ne répond. Lève sinon.
 */
export async function fetchMosquesAround(pos: Position): Promise<OsmMosque[]> {
  const local = await loadFrance();
  if (local.covers(pos)) return nearest(local.list, pos);
  const latitude = Number(pos.latitude.toFixed(1));
  const longitude = Number(pos.longitude.toFixed(1));
  const key = `${latitude},${longitude}`;
  const cache = readJSON<Cache>(CACHE_KEY, {});
  const known = cache[key];
  if (known?.rows && Date.now() - known.at < CACHE_MS) return nearest(known.rows.map(fromRow), pos);
  try {
    const rows = await fetchRows(latitude, longitude);
    if (rows.length) {
      const recent = Object.entries({ ...cache, [key]: { at: Date.now(), rows } })
        .filter(([, v]) => v.rows)
        .sort(([, a], [, b]) => b.at - a.at)
        .slice(0, CACHE_PLACES);
      writeJSON<Cache>(CACHE_KEY, Object.fromEntries(recent));
    }
    return nearest(rows.map(fromRow), pos);
  } catch (e) {
    if (known?.rows) return nearest(known.rows.map(fromRow), pos);
    throw e;
  }
}

function nearest(list: LocalMosque[], pos: Position): OsmMosque[] {
  return list
    .map((m) => ({ ...m, km: distanceKm(pos, m) }))
    .filter((m) => m.km <= RADIUS_KM)
    .sort((a, b) => a.km - b.km)
    .slice(0, 50);
}
