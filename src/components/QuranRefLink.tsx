import { useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { fetchVersePage } from "@/lib/mushaf";

/** Référence coranique cliquable : ouvre le Mushaf à la page du verset (qui est surligné). */
export function QuranRefLink({
  verseKey,
  className,
  children,
}: {
  /** « sourate:āyah », ex. « 3:190 » ; plusieurs āyāt séparées par des virgules (toutes surlignées). */
  verseKey: string;
  className?: string;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const open = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const page = await fetchVersePage(verseKey.split(",")[0]);
      navigate({
        to: "/quran/page/$page",
        params: { page: String(page) },
        search: { mark: verseKey },
      });
    } catch {
      setBusy(false);
    }
  };
  return (
    <button
      type="button"
      onClick={() => void open()}
      className={`underline decoration-dotted underline-offset-4 ${busy ? "opacity-60" : ""} ${className ?? ""}`}
    >
      {children}
    </button>
  );
}
