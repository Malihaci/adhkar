import { FloatingNav } from "@/components/FloatingNav";
import { PlusSheet } from "@/components/PlusSheet";
import { useImmersive } from "@/lib/useImmersive";
import { useEffect, useRef, useState } from "react";
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  Home,
  Check,
  Info,
  Star,
  List,
  Hash,
  MoreHorizontal,
  Pause,
  Play,
  Share2,
  X, BookOpen, ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { BookText } from "@/components/BookText";
import { QuranRefLink } from "@/components/QuranRefLink";
import { QuranDhikrText } from "@/components/QuranDhikrText";
import { SourceInfo } from "@/components/SourceInfo";

import type { Dhikr } from "@/data/adhkar";
import { useDailyProgress, useFavorites, getLastReadIndex } from "@/lib/storage";
import { usePreferences, type ReadingSize } from "@/lib/preferences";
import { quranRefLabel } from "@/data/surah-names";
import { shareDhikr } from "@/lib/share";
import { dhikrFileSrc, useDhikrVerseAudio } from "@/lib/dhikrAudio";
import { READ_ALOUD_ENABLED, useReadAloud, withoutQuran } from "@/lib/readAloud";
import { GHAMIDI_UNAVAILABLE_REASON } from "@/lib/adhkarGhamidi";
import { COUNTER_DHIKR_IDS } from "@/lib/dhikrCounter";
import { cn } from "@/lib/utils";
import { useSmartBack } from "@/lib/nav";
import { useLocalState } from "@/lib/storage";
import { LIVRE_CHAPTERS } from "@/data/adhkar-livre-2";
import { LIVRE_NOTES_FR } from "@/data/livre-notes-fr";

const ARABIC_SIZE: Record<ReadingSize, string> = {
  normal: "text-[calc(1.5rem*var(--ar-k))] leading-[2] sm:text-[calc(1.9rem*var(--ar-k))] sm:leading-[2]",
  large: "text-[calc(1.9rem*var(--ar-k))] leading-[1.95] sm:text-[calc(2.3rem*var(--ar-k))] sm:leading-[1.95]",
  xlarge: "text-[calc(2.3rem*var(--ar-k))] leading-[1.9] sm:text-[calc(2.8rem*var(--ar-k))] sm:leading-[1.9]",
};
/** Facteur d'échelle selon la LONGUEUR du texte : une sourate courte (Al-Ikhlâs)
 * reste très grande ; Âyat al-Kursî ou 2:285-286 descendent un peu pour rester
 * confortables — jamais sous 0.74 (lisibilité). "Normal/Grand/Très grand"
 * restent des intentions, ce facteur ne fait que les adapter au contenu. */
function arabicScale(text: string): number {
  const n = text.length;
  if (n <= 160) return 1;
  if (n <= 320) return 0.92;
  if (n <= 600) return 0.84;
  return 0.76;
}

const TEXT_SIZE: Record<ReadingSize, string> = {
  normal: "text-[15px]",
  large: "text-[18px]",
  xlarge: "text-[21px]",
};

interface Props {
  list: Dhikr[];
  accent?: "primary" | "gold";
  initialIndex?: number;
  /** Libellé affiché en haut (par défaut : matin / soir) */
  label?: string;
  /** Cible du bouton retour */
  backTo?: "/" | "/favoris" | "/duas-coran" | "/adhkar-adab";
  /** Petite ligne sous le titre (ex. « Invoque en pensant à … »). */
  banner?: string;
  /** Mémoriser la position de lecture (désactivé pour le parcours Favoris) */
  persist?: boolean;
}

/** Texte français complet du livre : la formule (entre {{ }}) est mise en valeur comme en arabe. */
const StarFilled = (p: { className?: string; strokeWidth?: number }) => (
  <Star {...p} className={cn(p.className, "fill-gold text-gold")} />
);

/** ⓘ discret à la fin d'un texte : ouvre « À propos de ce dhikr ». */
function InfoDot({ onClick, inline, ar }: { onClick: () => void; inline?: boolean; ar?: boolean }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label="Informations : source et explication"
      className={cn(
        "grid size-8 place-items-center rounded-full text-muted-foreground transition hover:text-primary",
        inline ? "ml-1 inline-grid align-middle" : ar ? "mr-auto" : "ml-auto",
      )}
    >
      <Info className="size-[18px]" />
    </button>
  );
}

function FrBook({ text }: { text: string }) {
  return (
    <>
      {text.split(/\{\{(.+?)\}\}/gs).map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="font-semibold text-gold">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function DhikrViewer({
  list,
  accent = "primary",
  initialIndex,
  label,
  backTo = "/",
  persist = true,
  banner,
}: Props) {
  useImmersive();
  const [plusOpen, setPlusOpen] = useState(false);
  const goBack = useSmartBack(backTo === "/favoris" || backTo === "/duas-coran" || backTo === "/adhkar-adab" ? backTo : "/");
  const { progress, increment, reset, setLastRead } = useDailyProgress();
  const { isFavorite, toggle } = useFavorites();
  const category = list[0]?.category ?? "morning";
  /**
   * `idx` démarre TOUJOURS à `initialIndex ?? 0` — jamais une lecture de
   * `localStorage` dans l'initialiseur : cette app est rendue côté serveur
   * (TanStack Start), et le serveur n'a pas accès au stockage du navigateur.
   * Un initialiseur paresseux lisant la position sauvegardée y renverrait
   * une AUTRE valeur que le rendu serveur (0) dès le tout premier rendu
   * client, avant même l'hydratation — React détecte alors un mismatch et
   * rejette l'arbre serveur (erreur "Hydration failed", vu en direct sur un
   * rechargement complet de /matin). La restauration doit donc rester dans
   * un effet (post-hydratation, comme `useLocalState`), mais SANS reproduire
   * l'ancienne course avec l'effet de persistance : voir l'effet unique
   * ci-dessous qui gère restauration ET persistance ensemble.
   */
  const [idx, setIdx] = useState(initialIndex ?? 0);
  const { prefs, updateAdhkar } = usePreferences();
  const showPhonetic = prefs.adhkar.phonetique;
  const showFrancais = prefs.adhkar.francais;
  const fontSize = prefs.adhkar.textSize;
  /** Préférences d'affichage/taille/audio : centralisées dans ⚙️ Paramètres
   * > Adhkār (chantier "Paramètres centralisés") — cet écran ne les
   * reconfigure plus lui-même, voir §11 mission ("le menu ⋯ contient
   * uniquement les actions propres au dhikr"). */
  const [liveOpen, setLiveOpen] = useState(false);
  /** Dhikr sauté avant la fin : bandeau discret « Revenir », jamais une modale. */
  const [skipped, setSkipped] = useState<{ idx: number; count: number; total: number } | null>(null);
  const skipTimer = useRef<number | undefined>(undefined);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  /** Indice affiché une seule fois : les bords gauche/droit de l'écran tournent les pages. */
  const [tapHint, setTapHint] = useState(false);
  useEffect(() => {
    try {
      if (window.localStorage.getItem("nm-adhkar-tap-hint")) return;
      window.localStorage.setItem("nm-adhkar-tap-hint", "1");
    } catch {
      /* stockage indisponible : on montre l'indice, sans le mémoriser */
    }
    setTapHint(true);
    const t = window.setTimeout(() => setTapHint(false), 4000);
    return () => window.clearTimeout(t);
  }, []);

  // La liste peut rétrécir (favori retiré) : rester dans les bornes
  useEffect(() => {
    setIdx((i) => Math.max(0, Math.min(i, list.length - 1)));
  }, [list.length]);

  const dhikr = list[Math.min(idx, list.length - 1)];

  /** Chapitre du livre d'où vient ce dhikr (id « livre-<n><lettre> ») : sert de « quand le dire » quand rien n'est précisé. */
  const chapter = dhikr.id.startsWith("livre-") ? LIVRE_CHAPTERS[dhikr.id.slice(6).replace(/[a-z]+$/, "")] : undefined;
  const chapterAr = chapter?.ar;
  const quandFr = dhikr.context || chapter?.title;
  /** "Version actuelle" (§13 mission) — inchangée : verseKeys exacts, jamais
   * un index de tableau, voir src/lib/dhikrAudio.ts. Le profil "ghamdi"
   * (§14 mission) reste honnêtement indisponible tant qu'aucun fichier
   * autorisé n'est fourni (src/lib/adhkarGhamidi.ts) — jamais de repli
   * silencieux vers l'autre voix. "Lecture continue" (§19) : uniquement en
   * fin NATURELLE de l'audio, jamais sur une pause manuelle.
   */
  const usingAfasyProfile = prefs.adhkar.audioProfile === "afasy";
  const tts = useReadAloud();
  const ttsStop = tts.stop;
  useEffect(() => ttsStop(), [idx, ttsStop]);
  const autoAdvanceRef = useRef(false);
  const dhikrAudio = useDhikrVerseAudio(
    usingAfasyProfile ? dhikr?.verseKeys : undefined,
    () => {
      if (prefs.adhkar.continuous && idx < list.length - 1) {
        autoAdvanceRef.current = true;
        setIdx((i) => Math.min(list.length - 1, i + 1));
      }
    },
    prefs.adhkar.speed,
    usingAfasyProfile && dhikr ? dhikrFileSrc(dhikr) : undefined,
  );
  useEffect(() => {
    if (!autoAdvanceRef.current) return;
    autoAdvanceRef.current = false;
    if (dhikrAudio.available) dhikrAudio.toggle();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  /**
   * Restauration (une seule fois, post-hydratation) PUIS persistance de la
   * position — dans le MÊME effet, pour ne jamais laisser la persistance
   * écrire une valeur transitoire pendant qu'une restauration est en cours
   * (§15/§19 mission : un aller-retour par ⚙️ Paramètres ne doit jamais
   * perdre le dhikr courant). Au tout premier passage, si une position
   * sauvegardée diffère de l'état initial (0), on l'applique et on sort
   * SANS persister cette valeur transitoire — l'effet se redéclenche
   * aussitôt avec le bon `idx` et persiste alors normalement.
   */
  const restoredRef = useRef(false);
  useEffect(() => {
    if (!restoredRef.current) {
      restoredRef.current = true;
      if (persist && typeof initialIndex !== "number") {
        const saved = getLastReadIndex(category);
        if (saved !== null && saved >= 0 && saved < list.length && saved !== idx) {
          setIdx(saved);
          return;
        }
      }
    }
    if (persist && dhikr) setLastRead(dhikr.id, dhikr.category, idx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  if (!dhikr) return null;

  const count = progress.counts[dhikr.id] ?? 0;
  const done = count >= dhikr.repetitions;
  const fav = isFavorite("dhikr", dhikr.id);

  const go = (d: number) => {
    setIdx((i) => Math.min(list.length - 1, Math.max(0, i + d)));
    setLiveOpen(false);
  };

  /** Section « Adhkār et ādāb » : lecture seule (pas de compteur). */
  const plain = dhikr.category === "livre";
  /** Écouter, harmonisé avec le reste de l'application : l'audio du dhikr
   * (récitation / fichier enregistré) s'il existe, sinon la voix du téléphone
   * sur le texte arabe — jamais pour un texte coranique (dua_coran / āyāt). */
  const canDeviceVoice = READ_ALOUD_ENABLED && dhikr.category !== "dua_coran" && !dhikr.verseKeys?.length;
  const canListen = dhikrAudio.available || canDeviceVoice;
  const listening = dhikrAudio.playing || tts.playing;
  const toggleListen = () => {
    if (dhikrAudio.available) return dhikrAudio.toggle();
    if (tts.playing) return tts.pause();
    tts.play([{ text: withoutQuran(dhikr.arabic), lang: "ar" }]);
  };
  const tracked = category === "morning" || category === "evening";
  /** Suivant : jamais bloquant. Sur Matin/Soir, un dhikr à 1 répétition est
   * validé en passant ; un dhikr à plusieurs répétitions non terminé est
   * signalé par un bandeau « Revenir » puis repris dans le récap de fin. */
  const tryGo = (d: number) => {
    if (d > 0 && !done && tracked) {
      if (dhikr.repetitions <= 1) {
        increment(dhikr.id, dhikr.repetitions);
      } else {
        setSkipped({ idx, count, total: dhikr.repetitions });
        window.clearTimeout(skipTimer.current);
        skipTimer.current = window.setTimeout(() => setSkipped(null), 5000);
      }
    }
    go(d);
  };
  const incomplete = tracked
    ? list.map((x, i) => ({ i, left: x.repetitions - (progress.counts[x.id] ?? 0) })).filter((x) => x.left > 0)
    : [];
  const resumeAt = (i: number) => {
    setSkipped(null);
    setIdx(i);
  };

  const onCount = () => {
    if (done) return;
    increment(dhikr.id, dhikr.repetitions);
    const newCount = count + 1;
    try {
      navigator.vibrate?.(newCount >= dhikr.repetitions ? [30, 40, 30] : 15);
    } catch {
      /* vibration indisponible */
    }
    if (newCount >= dhikr.repetitions && idx < list.length - 1) {
      window.setTimeout(() => go(1), 700);
    }
  };

  /** Tape sur le quart gauche = dhikr précédent, sur le quart droit = suivant, au milieu = +1
   * au compteur (sur toute la hauteur ; pas de compteur pour la section « livre »).
   * `click` ne se déclenche pas pour un défilement ou un balayage, ni sur un lien ou un bouton. */
  const onTapEdges = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a,button,input,textarea,select,[role=button]")) return;
    if (window.getSelection()?.toString()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    if (x < 0.25) {
      if (idx > 0) go(-1);
    } else if (x > 0.75) {
      if (idx < list.length - 1) tryGo(1);
    } else if (!plain) {
      onCount();
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) tryGo(1);
      else go(-1);
    }
  };

  return (
    <div className="fixed inset-x-0 top-0 bottom-0 z-30 flex flex-col bg-background p-2 sm:p-3">
      {/* Plein écran fixe (et non h-[100dvh]) : la barre du haut et celle du bas restent
          en place quelle que soit la hauteur réelle de l'écran ; seul le texte défile. */}
      <article
        className="surface-card relative flex min-h-0 flex-1 flex-col overflow-hidden"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Header épuré (§9 mission) : plus de Play/Favori/Partager/Aa
            permanents — seulement le titre (jusqu'à 2 lignes avant de
            tronquer) et deux icônes discrètes (feuille = "Vivre ce dhikr",
            ⋯ = actions du dhikr). Affichage/taille/audio vivent désormais
            uniquement dans ⚙️ Paramètres > Adhkār. */}
        <header className="flex items-start gap-2 border-b border-border px-3 py-2.5 sm:px-4">
          <button
            onClick={goBack}
            aria-label="Retour"
            className="-ml-1 grid size-10 shrink-0 place-items-center rounded-full text-foreground transition hover:bg-muted"
          >
            <ArrowLeft className="size-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted-foreground">
              {label ??
                (category === "morning"
                  ? "Adhkâr du matin"
                  : category === "evening"
                    ? "Adhkâr du soir"
                    : "Adhkâr")}
              <span
                className={cn(
                  "ml-2 font-bold tabular-nums",
                  accent === "gold" ? "text-gold" : "text-primary",
                )}
              >
                {idx + 1} / {list.length}
              </span>
            </p>
            <h1 className="font-display text-xl font-bold leading-snug text-foreground sm:text-2xl">
              {dhikr.title}
            </h1>
            {banner && <p className="mt-0.5 text-xs font-semibold text-primary">{banner}</p>}
            {showFrancais && quandFr && (
              <p className="mt-1 text-xs leading-snug text-gold">
                <span
                  className={cn(
                    "mr-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold text-white",
                    dhikr.category === "dua_coran" ? "bg-muted-foreground/70" : "bg-gold",
                  )}
                >
                  {dhikr.category === "dua_coran" ? "Contexte" : "Quand"}
                </span>
                {quandFr}
              </p>
            )}
            {dhikr.category === "dua_coran" && quranRefLabel(dhikr.reference) && (
              <p className="mt-0.5 text-xs font-semibold text-gold">
                <QuranRefLink verseKey={dhikr.verseKeys?.[0] ?? dhikr.reference.match(/Coran (d+:d+)/)?.[1] ?? "1:1"}>
                  {quranRefLabel(dhikr.reference)}
                </QuranRefLink>
              </p>
            )}
          </div>
        </header>

        {audioUnavailable && (
          <p className="bg-muted/40 px-3 py-1.5 text-center text-[11px] text-muted-foreground">
            {usingAfasyProfile ? "Audio indisponible pour ce dhikr." : GHAMIDI_UNAVAILABLE_REASON}
          </p>
        )}

        {/* Content */}
        <div
          onClick={onTapEdges}
          className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-3 py-3 sm:px-6"
        >
          <div style={{ ["--ar-k" as string]: arabicScale(dhikr.arabic) } as React.CSSProperties}>
            {dhikr.book ? (
              <BookText text={dhikr.book} notes={dhikr.bookNotes} className={ARABIC_SIZE[fontSize]} suffix={<InfoDot inline onClick={() => setLiveOpen(true)} />} />
            ) : (
              <QuranDhikrText dhikr={dhikr} className={ARABIC_SIZE[fontSize]} suffix={<InfoDot inline onClick={() => setLiveOpen(true)} />} />
            )}
          </div>

          {showPhonetic && dhikr.phonetic && (
            <p className={cn("border-t border-border pt-3 italic leading-relaxed text-foreground", TEXT_SIZE[fontSize])}>
              {dhikr.phonetic}
            </p>
          )}

          {showFrancais && (
            <>
              <p className={cn("border-t border-border pt-3 leading-relaxed text-foreground", TEXT_SIZE[fontSize])}>
                {dhikr.bookFr ? <FrBook text={dhikr.bookFr} /> : dhikr.translation}
                {" "}
                <InfoDot inline onClick={() => setLiveOpen(true)} />
              </p>
              {dhikr.bookNotes && dhikr.bookNotes.length > 0 && (
                <ol className="space-y-1 border-t border-border pt-3 text-[13px] leading-relaxed text-muted-foreground">
                  {dhikr.bookNotes.map((n, i) => (
                    <li key={i}>
                      <span className="mr-1 font-semibold tabular-nums">({i + 1})</span>
                      {LIVRE_NOTES_FR[n] ?? ""}
                    </li>
                  ))}
                  <li className="list-none text-[11px] italic opacity-70">Notes traduites : brouillon, à relire.</li>
                </ol>
              )}
            </>
          )}
        </div>

        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 top-1/2 z-10 flex -translate-y-1/2 justify-between px-1 transition-opacity duration-700",
            tapHint ? "opacity-100" : "opacity-0",
          )}
        >
          <span className="grid size-9 place-items-center rounded-full bg-foreground/10 text-foreground/60">
            <ChevronLeft className="size-5" />
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-foreground/10 text-foreground/60">
            <ChevronRight className="size-5" />
          </span>
        </div>

        {skipped ? (
          <div className="flex items-center justify-between gap-3 border-t border-border bg-gold/10 px-3 py-2 text-xs text-foreground">
            <span>Non terminé ({skipped.count}/{skipped.total})</span>
            <button onClick={() => resumeAt(skipped.idx)} className="font-semibold text-primary">
              Revenir
            </button>
          </div>
        ) : (
          idx === list.length - 1 &&
          incomplete.filter((x) => x.i !== idx).length > 0 && (
            <div className="flex items-center justify-between gap-3 border-t border-border bg-gold/10 px-3 py-2 text-xs text-foreground">
              <span>
                {incomplete.filter((x) => x.i !== idx).length} dhikr non terminé
                {incomplete.filter((x) => x.i !== idx).length > 1 ? "s" : ""}
              </span>
              <button
                onClick={() => resumeAt(incomplete.find((x) => x.i !== idx)!.i)}
                className="font-semibold text-primary"
              >
                Reprendre
              </button>
            </div>
          )
        )}

        <div aria-hidden className="h-[calc(5rem+env(safe-area-inset-bottom))] shrink-0" />
        <FloatingNav
          items={[
            { key: "accueil", to: "/", label: "Accueil", icon: Home },
            ...(canListen
              ? [
                  {
                    key: "play",
                    label: listening ? "Pause" : "Écouter",
                    icon: listening ? Pause : Play,
                    onClick: toggleListen,
                    active: listening,
                  },
                ]
              : []),
            ...(!plain
              ? [
                  {
                    key: "count",
                    label: done ? "Terminé" : `Compter (${count} sur ${dhikr.repetitions})`,
                    primary: true,
                    hideLabel: true,
                    countLabel: done ? "✓" : `${count} / ${dhikr.repetitions}`,
                    progress: Math.min(1, count / dhikr.repetitions),
                    onClick: onCount,
                    disabled: done,
                    icon: Check,
                  },
                ]
              : []),
            {
              key: "fav",
              label: "Favori",
              icon: fav ? StarFilled : Star,
              onClick: () => toggle("dhikr", dhikr.id),
              active: fav,
            },
            { key: "plus", label: "Plus", icon: MoreHorizontal, onClick: () => setPlusOpen(true) },
          ]}
        />
        {plusOpen && (
          <PlusSheet
            onClose={() => setPlusOpen(false)}
            header={
              <>
              {(COUNTER_DHIKR_IDS as readonly string[]).includes(dhikr.id) && (
                <Link
                  to="/compteur/$dhikrId"
                  params={{ dhikrId: dhikr.id }}
                  onClick={() => setPlusOpen(false)}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-muted"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/12 text-primary">
                    <Hash className="size-4" />
                  </span>
                  <span className="text-sm font-medium text-foreground">Compter ce dhikr</span>
                </Link>
              )}
              <button
                onClick={() => {
                  toggle("dhikr", dhikr.id);
                  setPlusOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-muted"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                  <Heart className={cn("size-4", fav && "fill-gold text-gold")} />
                </span>
                <span className="text-sm font-medium text-foreground">
                  {fav ? "Retirer des favoris" : "Ajouter aux favoris"}
                </span>
              </button>
              <button
                onClick={() => {
                  shareDhikr(dhikr, idx);
                  setPlusOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-muted"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                  <Share2 className="size-4" />
                </span>
                <span className="text-sm font-medium text-foreground">Partager</span>
              </button>
              {dhikr.collection ? (
                <div className="flex items-center gap-3 rounded-xl px-3 py-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                    <Info className="size-4 opacity-0" aria-hidden />
                  </span>
                  <SourceInfo
                    sourceTitle={dhikr.collection}
                    sourceReference={dhikr.hadithNumber}
                    sourceAuthor={dhikr.narrator}
                    authenticity={
                      dhikr.authenticityGrade
                        ? `${dhikr.authenticityGrade}${dhikr.authenticityGrader ? " — " + dhikr.authenticityGrader : ""}`
                        : undefined
                    }
                    nature={dhikr.evidenceSummaryFr}
                  />
                  <span className="text-xs text-muted-foreground">{dhikr.reference}</span>
                </div>
              ) : (
                <p className="px-3 py-3 text-xs text-muted-foreground">{dhikr.reference}</p>
              )}
              <Link
                to="/parametres"
                search={{ section: "adhkar" }}
                onClick={() => setPlusOpen(false)}
                className="mt-1 flex w-full items-center justify-between rounded-xl border-t border-border px-3 py-3 text-sm text-foreground transition hover:bg-muted"
              >
                <span>Affichage et audio…</span>
                <ChevronRight className="size-4 text-muted-foreground" />
              </Link>
              </>
            }
          />
        )}

        {/* Petite feuille "Vivre ce dhikr" (§10 mission) — même langage
            visuel que "Vivre cette page" côté Coran : une vraie icône
            vectorielle (Leaf), jamais d'emoji comme asset final, ouvrant une
            feuille compacte plutôt qu'un gros bandeau permanent. */}
        {liveOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end"
            onClick={() => setLiveOpen(false)}
          >
            <div
              className="flex max-h-[75dvh] w-full flex-col rounded-t-3xl border-t border-border bg-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 px-5 pb-3 pt-4">
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
                  <Info className="size-5 text-primary" /> À propos de ce dhikr
                </h2>
                <button
                  onClick={() => setLiveOpen(false)}
                  aria-label="Fermer"
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-border"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 pb-5 text-sm leading-relaxed text-foreground">
                {/* Le récit du livre est déjà dans le texte : on ne le répète pas. */}
                {!dhikr.bookFr && <p>{dhikr.explanation}</p>}
                {(dhikr.translationStatus === "draft" || dhikr.bookFr) && (
                  <p className="text-xs italic text-muted-foreground">Traduction française : brouillon, à relire.</p>
                )}
                {dhikr.merits && <p>{dhikr.merits}</p>}
                {dhikr.verseKeys?.[0] && (() => {
                  const [sura, ayah] = dhikr.verseKeys[0].split(":");
                  return (
                    <Link
                      to="/etude/$surah/$ayah"
                      params={{ surah: sura, ayah }}
                      className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/8 px-3 py-2.5 text-sm font-semibold text-primary"
                    >
                      <BookOpen className="size-4" /> Étudier l'āyah {sura}:{ayah} dans le Mushaf
                    </Link>
                  );
                })()}
                <div className="flex items-center gap-1 border-t border-border pt-3 text-xs text-muted-foreground">
                  <span>{dhikr.reference}</span>
                  {dhikr.collection && (
                    <SourceInfo
                      sourceTitle={dhikr.collection}
                      sourceReference={dhikr.hadithNumber}
                      sourceAuthor={dhikr.narrator}
                      authenticity={
                        dhikr.authenticityGrade
                          ? `${dhikr.authenticityGrade}${dhikr.authenticityGrader ? " — " + dhikr.authenticityGrader : ""}`
                          : undefined
                      }
                      nature={dhikr.evidenceSummaryFr}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ⋯ — uniquement les actions propres au dhikr (§11 mission) :
            Favori, Partager, Source. Taille/Français/Phonétique/Audio ne
            sont plus jamais répétés ici, voir ⚙️ Paramètres > Adhkār. */}
      </article>
    </div>
  );
}
