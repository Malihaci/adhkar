import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Lecture à voix haute du contenu (tafsīr, tadabbur, dhikr, hadith…).
 * Source choisie automatiquement pour chaque passage :
 *  1. un fichier audio fourni (`audioSrc` : récitation, enregistrement, voix
 *     générée à l'avance) ;
 *  2. sinon la voix de synthèse du téléphone (Web Speech API).
 * Le Coran n'est JAMAIS lu par la voix du téléphone : les citations ﴿ … ﴾ sont
 * sautées (l'āyah elle-même passe par la récitation, ailleurs).
 */
/**
 * Lecture à voix haute en pause : la voix du téléphone n'est pas assez bonne.
 * Le code reste en place ; passer à `true` pour réafficher les boutons
 * (Écouter des cartes, barre Écouter, « Lire la sélection », voix dans les adhkār).
 */
export const READ_ALOUD_ENABLED = false;

export type ReadLang = "ar" | "fr";
export interface ReadSegment {
  text: string;
  lang: ReadLang;
  /** Fichier audio à jouer à la place de la voix du téléphone. */
  audioSrc?: string;
  /** Élément affiché, surligné pendant sa lecture. */
  el?: HTMLElement;
  /** Coran : uniquement l'audio (récitation), jamais la voix du téléphone. */
  audioOnly?: boolean;
}
export type ReadSource = "audio" | "device" | null;

const ARABIC = /[؀-ۿ]/g;
export const detectLang = (t: string): ReadLang =>
  (t.match(ARABIC)?.length ?? 0) > t.replace(/\s/g, "").length / 3 ? "ar" : "fr";

/** Retire les citations coraniques ﴿ … ﴾ ou { … } (jamais lues par une voix de synthèse). */
export const withoutQuran = (t: string) =>
  t
    .replace(/﴿[^﴾]*﴾?/g, " ")
    .replace(/\{[^}]*\}/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Découpe en phrases courtes : Chrome coupe les textes longs. */
export function sentences(text: string, max = 220): string[] {
  const parts = text.split(/(?<=[.!?؟;؛\n])\s+/u);
  const out: string[] = [];
  for (const p of parts) {
    let rest = p.trim();
    while (rest.length > max) {
      let cut = rest.lastIndexOf("،", max);
      if (cut < max / 2) cut = rest.lastIndexOf(",", max);
      if (cut < max / 2) cut = rest.lastIndexOf(" ", max);
      if (cut < max / 2) cut = max;
      out.push(rest.slice(0, cut + 1).trim());
      rest = rest.slice(cut + 1).trim();
    }
    if (rest) out.push(rest);
  }
  return out;
}

/**
 * Passages lisibles d'un bloc affiché : paragraphes / éléments de liste / titres
 * visibles, sans les boutons ni ce qui porte `data-noread`.
 */
export function segmentsFromDom(root: HTMLElement | null): ReadSegment[] {
  if (!root) return [];
  const all = Array.from(root.querySelectorAll<HTMLElement>("p, li, h3, blockquote"));
  const picked = all.filter((el) => {
    if (el.closest("[data-noread], button, [aria-hidden='true']")) return false;
    if (!el.offsetParent) return false; // masqué
    // pas un conteneur d'autres passages retenus (on lit le plus petit bloc)
    return !all.some((o) => o !== el && el.contains(o));
  });
  return picked
    .map((el) => {
      const text = withoutQuran(el.innerText || "");
      return { text, lang: detectLang(text), el };
    })
    .filter((s) => s.text.length > 1);
}

function pickVoice(lang: ReadLang): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis?.getVoices() ?? [];
  const want = lang === "ar" ? "ar" : "fr";
  const list = voices.filter((v) => v.lang.toLowerCase().startsWith(want));
  return list.find((v) => /google|natural|neural/i.test(v.name)) ?? list[0];
}

export function hasVoiceFor(lang: ReadLang): boolean {
  if (typeof window === "undefined" || !window.speechSynthesis) return false;
  return !!pickVoice(lang);
}

const ACTIVE = "read-aloud-active";

/** Un seul lecteur à la fois dans toute l'application. */
let stopActive: (() => void) | null = null;

export function useReadAloud() {
  const [playing, setPlaying] = useState(false);
  const [source, setSource] = useState<ReadSource>(null);
  const [rate, setRate] = useState(1);
  const [missingVoice, setMissingVoice] = useState<ReadLang | null>(null);
  const segsRef = useRef<ReadSegment[]>([]);
  const posRef = useRef({ seg: 0, chunk: 0 });
  const runRef = useRef(0); // invalide les rappels d'une lecture arrêtée
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rateRef = useRef(rate);
  rateRef.current = rate;

  const mark = (el?: HTMLElement) => {
    document.querySelectorAll(`.${ACTIVE}`).forEach((x) => x.classList.remove(ACTIVE));
    if (el) {
      el.classList.add(ACTIVE);
      el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  };

  const halt = useCallback(() => {
    runRef.current++;
    window.speechSynthesis?.cancel();
    audioRef.current?.pause();
    setPlaying(false);
  }, []);

  const stop = useCallback(() => {
    halt();
    posRef.current = { seg: 0, chunk: 0 };
    setSource(null);
    mark(undefined);
  }, [halt]);

  const step = useCallback(
    (run: number) => {
      if (run !== runRef.current) return;
      const segs = segsRef.current;
      const { seg, chunk } = posRef.current;
      if (seg >= segs.length) {
        stop();
        return;
      }
      const s = segs[seg];
      mark(s.el);
      const next = (nextChunk: boolean) => {
        if (run !== runRef.current) return;
        posRef.current = nextChunk ? { seg, chunk: chunk + 1 } : { seg: seg + 1, chunk: 0 };
        step(run);
      };

      if (s.audioSrc) {
        setSource("audio");
        const a = audioRef.current ?? new Audio();
        audioRef.current = a;
        a.src = s.audioSrc;
        a.playbackRate = rateRef.current;
        // Fichier absent ou illisible : voix du téléphone à la place (jamais pour le Coran).
        const fallback = () => {
          if (run !== runRef.current) return;
          if (s.audioOnly) return next(false);
          segs[seg] = { ...s, audioSrc: undefined };
          step(run);
        };
        a.onended = () => next(false);
        a.onerror = fallback;
        a.play().catch(fallback);
        return;
      }
      if (s.audioOnly) return next(false);

      const parts = sentences(s.text);
      if (chunk >= parts.length) return next(false);
      const synth = window.speechSynthesis;
      const voice = pickVoice(s.lang);
      if (!synth || !voice) {
        setMissingVoice(s.lang);
        return next(false); // passage sauté, on continue
      }
      setSource("device");
      const u = new SpeechSynthesisUtterance(parts[chunk]);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = rateRef.current;
      u.onend = () => next(true);
      u.onerror = (e) => {
        if (e.error === "interrupted" || e.error === "canceled") return;
        next(true);
      };
      synth.speak(u);
    },
    [stop],
  );

  /** Lance (ou reprend) la lecture des passages donnés. */
  const play = useCallback(
    (segments: ReadSegment[]) => {
      if (stopActive && stopActive !== stop) stopActive();
      stopActive = stop;
      halt();
      if (!segments.length) return;
      // Nouveau contenu → depuis le début ; même contenu → reprise au passage en cours.
      const same =
        segsRef.current.length === segments.length &&
        segsRef.current.every((s, i) => s.text === segments[i].text);
      segsRef.current = segments;
      if (!same) posRef.current = { seg: 0, chunk: 0 };
      setMissingVoice(null);
      setPlaying(true);
      const run = runRef.current;
      // Les voix arrivent parfois après le premier appel (Chrome).
      if (window.speechSynthesis && !window.speechSynthesis.getVoices().length) {
        let started = false;
        const go = () => {
          if (started) return;
          started = true;
          step(run);
        };
        window.speechSynthesis.addEventListener("voiceschanged", go, { once: true });
        window.setTimeout(go, 600);
        return;
      }
      step(run);
    },
    [halt, step, stop],
  );

  const pause = halt;

  // Arrêt en quittant la page.
  useEffect(() => () => stop(), [stop]);

  return { playing, source, rate, setRate, missingVoice, play, pause, stop };
}
