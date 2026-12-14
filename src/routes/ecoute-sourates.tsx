import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Minus, Pause, Play, Plus, SkipBack, SkipForward, Square, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { fetchChapters, getReciter, RECITERS, verseAudioUrl, type Chapter } from "@/lib/mushaf";
import { resolveAudioSrc } from "@/lib/offline";
import { usePreferences } from "@/lib/preferences";
import { readJSON, writeJSON } from "@/lib/storage";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/ecoute-sourates")({
  head: () => ({
    meta: [
      { title: "Écoute de sourates — NurMaLiHa" },
      {
        name: "description",
        content:
          "Choisissez des sourates, le nombre d'écoutes de chacune et le nombre de tours de la sélection.",
      },
    ],
  }),
  component: EcouteSouratesPage,
});

/** Une sourate de la sélection et le nombre de fois où elle est récitée d'affilée. */
interface Item {
  surah: number;
  times: number;
}

interface Saved {
  items: Item[];
  /** Nombre de tours de toute la sélection ; 0 = sans fin. */
  rounds: number;
  reciterId?: string;
}

const KEY = "adhkar:ecoute-sourates";
const ROUND_CHOICES = [1, 2, 3, 5, 0] as const;
const MAX_TIMES = 20;

/** Position de lecture : tour, sourate de la sélection, répétition, verset (0 = basmala). */
interface Pos {
  round: number;
  idx: number;
  rep: number;
  ayah: number;
}

/** La basmala est lue avant chaque sourate, sauf Al-Fātiḥa (c'est son premier verset)
 * et At-Tawba (elle n'en a pas). Fichier : verset 1:1 du récitateur. */
const hasBasmala = (surah: number) => surah !== 1 && surah !== 9;

function firstAyah(surah: number) {
  return hasBasmala(surah) ? 0 : 1;
}

function EcouteSouratesPage() {
  const { prefs } = usePreferences();
  const { data: chapters } = useQuery({
    queryKey: ["chapters-fr"],
    queryFn: fetchChapters,
    staleTime: Infinity,
  });
  const byId = useMemo(
    () => new Map<number, Chapter>((chapters ?? []).map((c) => [c.id, c])),
    [chapters],
  );

  const [items, setItems] = useState<Item[]>([]);
  const [rounds, setRounds] = useState<number>(1);
  const [reciterId, setReciterId] = useState<string>("");
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const s = readJSON<Saved | null>(KEY, null);
    if (s) {
      setItems(s.items ?? []);
      setRounds(s.rounds ?? 1);
      if (s.reciterId) setReciterId(s.reciterId);
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) writeJSON<Saved>(KEY, { items, rounds, reciterId: reciterId || undefined });
  }, [items, rounds, reciterId, loaded]);
  const reciter = getReciter(reciterId || prefs.quran?.reciterId);

  // ---------------------------------------------------------------- lecture
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [pos, setPos] = useState<Pos | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Les gestionnaires d'évènements lisent l'état le plus récent via ces références.
  const stateRef = useRef({ items, rounds, byId, reciterId: reciter.id });
  stateRef.current = { items, rounds, byId, reciterId: reciter.id };
  const posRef = useRef<Pos | null>(null);

  /** Position suivante, ou null quand la sélection est terminée. */
  const nextPos = useCallback((p: Pos): Pos | null => {
    const { items, rounds, byId } = stateRef.current;
    const item = items[p.idx];
    const count = item ? (byId.get(item.surah)?.versesCount ?? 0) : 0;
    if (item && p.ayah < count) return { ...p, ayah: p.ayah + 1 };
    if (item && p.rep + 1 < item.times)
      return { ...p, rep: p.rep + 1, ayah: firstAyah(item.surah) };
    if (p.idx + 1 < items.length)
      return { round: p.round, idx: p.idx + 1, rep: 0, ayah: firstAyah(items[p.idx + 1].surah) };
    if (rounds === 0 || p.round + 1 < rounds) {
      return items.length
        ? { round: p.round + 1, idx: 0, rep: 0, ayah: firstAyah(items[0].surah) }
        : null;
    }
    return null;
  }, []);

  const urlFor = useCallback((p: Pos) => {
    const { items, reciterId } = stateRef.current;
    const surah = items[p.idx].surah;
    return verseAudioUrl(reciterId, p.ayah === 0 ? "1:1" : `${surah}:${p.ayah}`);
  }, []);

  const playAt = useCallback(
    async (p: Pos | null) => {
      const el = audioRef.current;
      posRef.current = p;
      setPos(p);
      if (!el) return;
      if (!p) {
        el.pause();
        setPlaying(false);
        return;
      }
      setError(null);
      el.src = await resolveAudioSrc(urlFor(p));
      try {
        await el.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
      // Préchargement du verset suivant pour enchaîner sans blanc.
      const n = nextPos(p);
      if (n) {
        const pre = new Audio();
        pre.preload = "auto";
        pre.src = urlFor(n);
      }
    },
    [nextPos, urlFor],
  );

  useEffect(() => {
    const el = new Audio();
    el.preload = "auto";
    audioRef.current = el;
    // Échecs d'affilée : au-delà de 3, on arrête (sinon, sans connexion et en
    // répétition infinie, la lecture tournerait à vide).
    let fails = 0;
    const onEnded = () => {
      const p = posRef.current;
      void playAt(p ? nextPos(p) : null);
    };
    const onPlaying = () => {
      fails = 0;
    };
    const onError = () => {
      fails += 1;
      if (fails >= 3) {
        setError(
          "Lecture arrêtée : plusieurs versets n'ont pas pu être lus. Vérifiez la connexion.",
        );
        void playAt(null);
        return;
      }
      setError("Ce verset n'a pas pu être lu (connexion ?). Passage au suivant.");
      onEnded();
    };
    el.addEventListener("ended", onEnded);
    el.addEventListener("playing", onPlaying);
    el.addEventListener("error", onError);
    return () => {
      el.pause();
      el.removeEventListener("ended", onEnded);
      el.removeEventListener("playing", onPlaying);
      el.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, [nextPos, playAt]);

  const canPlay = items.length > 0 && byId.size > 0;
  const start = () => {
    if (!canPlay) return;
    void playAt({ round: 0, idx: 0, rep: 0, ayah: firstAyah(items[0].surah) });
  };
  const togglePause = () => {
    const el = audioRef.current;
    if (!el) return;
    if (!pos) return start();
    if (el.paused) {
      void el
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      el.pause();
      setPlaying(false);
    }
  };
  const stop = () => void playAt(null);
  const jumpSurah = (delta: number) => {
    if (!pos) return;
    const idx = pos.idx + delta;
    if (idx < 0 || idx >= items.length) return;
    void playAt({ round: pos.round, idx, rep: 0, ayah: firstAyah(items[idx].surah) });
  };

  // Commandes de l'écran de verrouillage (Media Session), quand le navigateur les gère.
  const current = pos ? byId.get(items[pos.idx]?.surah ?? 0) : undefined;
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator) || !current) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: `${current.nameSimple} — ${current.nameArabic}`,
      artist: reciter.name,
      album: "NurMaLiHa",
    });
    navigator.mediaSession.setActionHandler("play", () => togglePause());
    navigator.mediaSession.setActionHandler("pause", () => togglePause());
    navigator.mediaSession.setActionHandler("nexttrack", () => jumpSurah(1));
    navigator.mediaSession.setActionHandler("previoustrack", () => jumpSurah(-1));
  });

  // ---------------------------------------------------------------- sélection
  const [toAdd, setToAdd] = useState("");
  const add = (surah: number) => {
    if (!surah || items.some((i) => i.surah === surah)) return;
    setItems((l) => [...l, { surah, times: 1 }]);
  };
  const setTimes = (surah: number, times: number) =>
    setItems((l) =>
      l.map((i) =>
        i.surah === surah ? { ...i, times: Math.min(MAX_TIMES, Math.max(1, times)) } : i,
      ),
    );
  const remove = (surah: number) => {
    if (pos) stop();
    setItems((l) => l.filter((i) => i.surah !== surah));
  };

  const name = (id: number) => {
    const c = byId.get(id);
    return c ? `${c.id}. ${c.nameSimple}` : `Sourate ${id}`;
  };

  return (
    <AppShell title="Écoute de sourates" subtitle="الاستماع إلى السور">
      <div className="space-y-4">
        <section className="space-y-2 rounded-2xl border border-border/60 bg-card px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Ma sélection
          </p>
          {items.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Ajoutez une ou plusieurs sourates ci-dessous.
            </p>
          )}
          {items.map((it) => {
            const c = byId.get(it.surah);
            const active = pos && items[pos.idx]?.surah === it.surah;
            return (
              <div
                key={it.surah}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-2 py-2",
                  active ? "bg-primary/10" : "bg-background/60",
                )}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-foreground">{name(it.surah)}</p>
                  {c && (
                    <p
                      lang="ar"
                      dir="rtl"
                      className="text-left font-arabic text-sm leading-[2] text-muted-foreground"
                    >
                      {c.nameArabic}
                    </p>
                  )}
                </div>
                <div
                  className="flex items-center gap-1"
                  aria-label={`Nombre d'écoutes de ${name(it.surah)}`}
                >
                  <button
                    type="button"
                    aria-label="Une écoute de moins"
                    onClick={() => setTimes(it.surah, it.times - 1)}
                    className="grid size-8 place-items-center rounded-full border border-border bg-background text-primary"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums">
                    ×{it.times}
                  </span>
                  <button
                    type="button"
                    aria-label="Une écoute de plus"
                    onClick={() => setTimes(it.surah, it.times + 1)}
                    className="grid size-8 place-items-center rounded-full border border-border bg-background text-primary"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>
                <button
                  type="button"
                  aria-label={`Retirer ${name(it.surah)}`}
                  onClick={() => remove(it.surah)}
                  className="grid size-8 place-items-center rounded-full text-muted-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>
            );
          })}

          <div className="flex gap-2 pt-1">
            <select
              value={toAdd}
              onChange={(e) => setToAdd(e.target.value)}
              className="min-w-0 flex-1 rounded-xl border border-border bg-background px-3 py-2 text-sm"
              aria-label="Sourate à ajouter"
            >
              <option value="">Choisir une sourate…</option>
              {(chapters ?? []).map((c) => (
                <option key={c.id} value={c.id} disabled={items.some((i) => i.surah === c.id)}>
                  {c.id}. {c.nameSimple} — {c.nameArabic}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                add(Number(toAdd));
                setToAdd("");
              }}
              disabled={!toAdd}
              className="rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-40"
            >
              Ajouter
            </button>
          </div>
        </section>

        <section className="space-y-2 rounded-2xl border border-border/60 bg-card px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Répéter toute la sélection
          </p>
          <div className="flex flex-wrap gap-2">
            {ROUND_CHOICES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRounds(r)}
                aria-pressed={rounds === r}
                className={cn(
                  "h-9 min-w-12 rounded-full px-3 text-sm font-semibold",
                  rounds === r
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-background text-foreground",
                )}
              >
                {r === 0 ? "∞" : `${r} fois`}
              </button>
            ))}
          </div>

          <label className="block pt-1">
            <span className="text-xs font-semibold text-muted-foreground">Récitateur</span>
            <select
              value={reciter.id}
              onChange={(e) => setReciterId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm"
            >
              {RECITERS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </label>
        </section>

        <section className="space-y-3 rounded-2xl border border-primary/30 bg-primary/5 px-4 py-3">
          {pos && current ? (
            <div className="text-sm text-foreground">
              <p className="font-semibold">
                {current.nameSimple} ·{" "}
                {pos.ayah === 0 ? "basmala" : `verset ${pos.ayah}/${current.versesCount}`}
              </p>
              <p className="text-xs text-muted-foreground">
                Écoute {pos.rep + 1}/{items[pos.idx].times} · tour {pos.round + 1}
                {rounds === 0 ? " (sans fin)" : `/${rounds}`}
              </p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              {items.length
                ? "Prêt. La basmala est lue avant chaque sourate, sauf Al-Fātiḥa et At-Tawba."
                : "Ajoutez des sourates pour commencer."}
            </p>
          )}
          {error && <p className="text-xs text-destructive">{error}</p>}
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Sourate précédente"
              onClick={() => jumpSurah(-1)}
              disabled={!pos || pos.idx === 0}
              className="grid size-11 place-items-center rounded-full border border-border bg-background text-primary disabled:opacity-40"
            >
              <SkipBack className="size-5" />
            </button>
            <button
              type="button"
              aria-label={playing ? "Pause" : "Lecture"}
              onClick={togglePause}
              disabled={!canPlay}
              className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground disabled:opacity-40"
            >
              {playing ? <Pause className="size-6" /> : <Play className="size-6" />}
            </button>
            <button
              type="button"
              aria-label="Sourate suivante"
              onClick={() => jumpSurah(1)}
              disabled={!pos || pos.idx >= items.length - 1}
              className="grid size-11 place-items-center rounded-full border border-border bg-background text-primary disabled:opacity-40"
            >
              <SkipForward className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Arrêter"
              onClick={stop}
              disabled={!pos}
              className="grid size-11 place-items-center rounded-full border border-border bg-background text-primary disabled:opacity-40"
            >
              <Square className="size-4" />
            </button>
          </div>
        </section>

        <p className="text-[11px] leading-snug text-muted-foreground">
          La lecture se fait verset par verset (il faut une connexion, sauf pour les versets déjà
          enregistrés hors ligne). Votre sélection est gardée sur ce téléphone.
        </p>
      </div>
    </AppShell>
  );
}
