import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Volume2 } from "lucide-react";
import {
  READ_ALOUD_ENABLED,
  detectLang,
  useReadAloud,
  withoutQuran,
  type ReadSegment,
} from "@/lib/readAloud";

/**
 * Partout dans l'application : sélectionner un passage fait apparaître
 * « Lire la sélection ». Jamais sur le texte du Coran (Mushaf, écoute de
 * sourates, āyah marquée `data-quran`) : le Coran passe par la récitation.
 */
const NO_READ_PATHS = ["/quran", "/ecoute-sourates"];

export function SelectionReader() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const r = useReadAloud();
  const [text, setText] = useState("");
  const disabled = !READ_ALOUD_ENABLED || NO_READ_PATHS.some((p) => path.startsWith(p));

  useEffect(() => {
    if (disabled) return;
    let timer = 0;
    const onSel = () => {
      const sel = window.getSelection();
      const t = sel?.toString().trim() ?? "";
      const node = sel?.anchorNode;
      const el = node instanceof Element ? node : node?.parentElement;
      const blocked = !!el?.closest("[data-quran], [data-noread], input, textarea");
      window.clearTimeout(timer);
      if (t && !blocked) setText(t);
      // On garde la dernière sélection un instant : l'appui sur le bouton peut l'effacer.
      else if (!t) timer = window.setTimeout(() => setText(""), 400);
      else setText("");
    };
    document.addEventListener("selectionchange", onSel);
    return () => {
      document.removeEventListener("selectionchange", onSel);
      window.clearTimeout(timer);
    };
  }, [disabled]);

  if (disabled || !text) return null;

  const read = () => {
    const segs: ReadSegment[] = text
      .split(/\n+/)
      .map((t) => withoutQuran(t))
      .filter((t) => t.length > 1)
      .map((t) => ({ text: t, lang: detectLang(t) }));
    setText("");
    window.getSelection()?.removeAllRanges();
    r.play(segs);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-28 z-[60] flex justify-center px-4">
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={read}
        className="pointer-events-auto flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg transition active:scale-95"
      >
        <Volume2 className="size-4" /> Lire la sélection
      </button>
    </div>
  );
}
