/**
 * Horaires de mosquées partagés entre utilisateurs (côté client).
 *
 * On ne partage que les heures recopiées et le lieu arrondi : ni nom, ni
 * identifiant de la personne. La mosquée est désignée par une empreinte, donc
 * aucun texte libre n'est publié. Jamais appliqué sans accord.
 */
import {
  calibrateMosque,
  computeMosqueTimings,
  defaultMosqueCalc,
  type MosqueCalc,
  type PublishedTimes,
} from "@/lib/mosqueCalc";
import type { Position } from "@/lib/myMosques";
import { todayISO, type PrayerKey, type PrayerTimings } from "@/lib/prayerTimes";

export interface SharedReport {
  date: string;
  times: PublishedTimes;
  ishaFixed: boolean;
}

export interface SharedPick extends SharedReport {
  /** Relevés qui donnent les mêmes horaires à 2 minutes près. */
  agree: number;
  /** Calcul calé sur ce relevé. */
  calc: MosqueCalc;
  /** Ce que ce relevé donne aujourd'hui. */
  today: PrayerTimings;
}

const plain = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/** Empreinte commune à tous ceux qui suivent la même mosquée. */
export async function mosqueKey(m: {
  id: string;
  name: string;
  city?: string;
  latitude: number;
  longitude: number;
}): Promise<string> {
  const raw = m.id.startsWith("osm:")
    ? m.id
    : `${plain(m.name)}|${plain(m.city ?? "")}|${Math.round(m.latitude)},${Math.round(m.longitude)}`;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
  return Array.from(new Uint8Array(digest).slice(0, 16), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

export async function fetchReports(keys: string[]): Promise<Record<string, SharedReport[]>> {
  if (!keys.length) return {};
  const res = await fetch(`/api/mosques?keys=${keys.slice(0, 60).join(",")}`);
  if (!res.ok) throw new Error(`mosques ${res.status}`);
  return ((await res.json()) as { reports: Record<string, SharedReport[]> }).reports;
}

export async function shareReport(
  key: string,
  place: Position & { timeZone: string },
  report: SharedReport,
): Promise<boolean> {
  try {
    const res = await fetch("/api/mosques", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        key,
        latitude: Number(place.latitude.toFixed(2)),
        longitude: Number(place.longitude.toFixed(2)),
        timeZone: place.timeZone,
        ...report,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

const COMPARED: PrayerKey[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
const MAX_AGE_DAYS = 60;

function minutesApart(a: string, b: string): number {
  const m = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3, 5));
  const d = Math.abs(m(a) - m(b));
  return Math.min(d, 1440 - d);
}

/** Le relevé le plus confirmé par les autres, puis le plus récent. */
export function pickReport(
  reports: SharedReport[],
  place: Position & { timeZone: string },
): SharedPick | null {
  const today = todayISO();
  const oldest = Date.now() - MAX_AGE_DAYS * 86_400_000;
  const usable = reports.flatMap((r) => {
    if (new Date(r.date + "T00:00:00").getTime() < oldest) return [];
    const result = calibrateMosque(defaultMosqueCalc(place, 0), r.date, r.times, r.ishaFixed);
    if (!("calc" in result)) return [];
    const timings = computeMosqueTimings(result.calc, today);
    return timings ? [{ ...r, calc: result.calc, today: timings }] : [];
  });
  return (
    usable
      .map((r) => ({
        ...r,
        agree: usable.filter((o) =>
          COMPARED.every((k) => minutesApart(o.today[k], r.today[k]) <= 2),
        ).length,
      }))
      .sort((a, b) => b.agree - a.agree || b.date.localeCompare(a.date))[0] ?? null
  );
}
