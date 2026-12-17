import { useEffect, useState, type ReactNode } from "react";

/** Découpe un texte en morceaux d'au plus `max` caractères, à la fin d'une phrase si possible. */
function chunkText(text: string, max = 1200): string[] {
  const out: string[] = [];
  let cur = "";
  for (const piece of text.split(/(?<=[.؟!۔:])\s+/)) {
    if (cur && cur.length + piece.length + 1 > max) {
      out.push(cur);
      cur = "";
    }
    cur = cur ? `${cur} ${piece}` : piece;
    while (cur.length > max) {
      out.push(cur.slice(0, max));
      cur = cur.slice(max);
    }
  }
  if (cur.trim()) out.push(cur);
  return out;
}

/**
 * Traduction française automatique. Utilise d'abord le traducteur du navigateur
 * (sur l'appareil) quand il existe ; sinon le service de traduction de Google,
 * appelé directement, sans bouton. Résultat gardé sur l'appareil.
 */
export async function translateToFrench(text: string, from: "ar" | "en"): Promise<string> {
  const T = (globalThis as unknown as { Translator?: any }).Translator;
  if (T) {
    try {
      const opts = { sourceLanguage: from, targetLanguage: "fr" };
      if ((await T.availability(opts)) !== "unavailable") {
        const tr = await T.create(opts);
        const parts = text.split(/\n+/).filter((p) => p.trim());
        const out: string[] = [];
        for (const p of parts) out.push(await tr.translate(p));
        return out.join("\n\n");
      }
    } catch {
      /* repli sur le service en ligne */
    }
  }
  // Service en ligne : une demande à la fois (des dizaines de demandes en même
  // temps sont refusées par Google), avec deux nouveaux essais espacés.
  const run = googleQueue.then(() => translateOnline(text, from));
  googleQueue = run.catch(() => undefined);
  return run;
}

let googleQueue: Promise<unknown> = Promise.resolve();

async function translateOnline(text: string, from: "ar" | "en"): Promise<string> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await translateOnlineOnce(text, from);
    } catch (e) {
      if (attempt >= 2) throw e;
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
    }
  }
}

async function translateOnlineOnce(text: string, from: "ar" | "en"): Promise<string> {
  const out: string[] = [];
  for (const para of text.split(/\n+/).filter((p) => p.trim())) {
    const pieces: string[] = [];
    for (const c of chunkText(para)) {
      const res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=fr&dt=t`,
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: `q=${encodeURIComponent(c)}`,
        },
      );
      if (!res.ok) throw new Error("translate " + res.status);
      const data = (await res.json()) as [string, string][][];
      pieces.push((data[0] ?? []).map((x) => x[0]).join(""));
    }
    out.push(pieces.join(" "));
  }
  return out.join("\n\n");
}

/** Texte traduit automatiquement en français, sans demander ; l'étiquette « non officielle » est portée par la source. */
export function AutoTranslate({
  cacheKey,
  text,
  from = "ar",
  className,
  sourceShown = false,
  info,
}: {
  cacheKey: string;
  text: string;
  from?: "ar" | "en";
  /** Le texte source est déjà affiché juste au-dessus : en cas d'échec, ne pas le répéter. */
  sourceShown?: boolean;
  /** « i » placé inline, à la toute fin du texte traduit. */
  info?: ReactNode;
  /** Remplace le style du texte traduit (par défaut : corps de lecture). */
  className?: string;
}) {
  const storeKey = `tr-fr:${cacheKey}`;
  const [fr, setFr] = useState<string | null>(null);
  const [state, setState] = useState<"busy" | "done" | "error">("busy");
  useEffect(() => {
    let cancelled = false;
    let cached: string | null = null;
    try {
      cached = localStorage.getItem(storeKey);
    } catch {
      /* indisponible */
    }
    if (cached) {
      setFr(cached);
      setState("done");
      return;
    }
    setFr(null);
    setState("busy");
    translateToFrench(text, from)
      .then((result) => {
        if (cancelled) return;
        setFr(result);
        setState("done");
        try {
          localStorage.setItem(storeKey, result);
        } catch {
          /* quota */
        }
      })
      .catch(() => {
        if (!cancelled) setState("error");
      });
    return () => {
      cancelled = true;
    };
  }, [storeKey, text, from]);

  if (state === "done" && fr) {
    return (
      <p className={className ?? "whitespace-pre-line text-[1.05rem] leading-[1.95] text-foreground"}>
        {fr}
        {info && <> {info}</>}
      </p>
    );
  }
  if (state === "error") {
    const google = `https://translate.google.com/?sl=${from}&tl=fr&text=${encodeURIComponent(text.slice(0, 1500))}&op=translate`;
    if (sourceShown)
      return (
        <p className="text-[11px] text-muted-foreground">
          Traduction indisponible ·{" "}
          <a href={google} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">
            Google Traduction ↗
          </a>
        </p>
      );
    // Pas de traduction : on montre le texte source (arabe ou anglais) tel quel.
    return (
      <div>
        <p
          lang={from}
          dir={from === "ar" ? "rtl" : "ltr"}
          className={
            from === "ar"
              ? "whitespace-pre-line text-right font-naskh text-[1.1rem] leading-[2.1] text-foreground"
              : "whitespace-pre-line text-[1rem] leading-[1.9] text-foreground"
          }
        >
          {text}
        </p>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Traduction indisponible pour le moment (texte original ci-dessus).{" "}
          <a href={google} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">
            Google Traduction ↗
          </a>
        </p>
      </div>
    );
  }
  return <p className="text-xs text-muted-foreground">Traduction…</p>;
}
