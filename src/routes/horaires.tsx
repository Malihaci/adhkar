import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Building2, ChevronDown, Clock, MapPin, Plus } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { MoveSuggestion } from "@/components/MoveSuggestion";
import {
  MOSQUE_KIND_LABELS,
  PRAYER_KEYS,
  PRAYER_LABELS,
  formatCountdown,
  getCorrection,
  getNextPrayer,
  isCalibrationOld,
  usePrayerTimings,
} from "@/lib/prayerTimes";
import { adoptKnownMosque } from "@/lib/myMosques";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/horaires")({
  head: () => ({
    meta: [
      { title: "Horaires de prière" },
      {
        name: "description",
        content: "Fajr, Dhuhr, ʿAsr, Maghrib, ʿIshāʾ et la prochaine prière.",
      },
    ],
  }),
  component: HorairesPage,
});

/**
 * Page épurée (chantier "Simplifier Horaires + Accueil") — ne garde que
 * l'essentiel : prochaine prière, compte à rebours, liste des 6 horaires,
 * et UNE ligne discrète de source. Tout le réglage (mosquée, localisation,
 * méthode, école ʿAsr, import/suppression de calendrier, messages
 * techniques) vit désormais dans ⚙️ Paramètres > Horaires — ⚙️ y ouvre
 * directement (settingsSearch), jamais un détour par un autre menu.
 */
function HorairesPage() {
  const { settings, timings, isPending, isError, mosqueKind } = usePrayerTimings();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => void adoptKnownMosque(), []);
  useEffect(() => {
    // Toutes les 15 s : le compte à rebours reste fluide et bascule sur la
    // prière suivante sans jamais rester bloqué (§ "jamais dans 0 min").
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  const next = timings ? getNextPrayer(timings, now) : null;

  // La provenance exacte est toujours écrite (ligne « Source » et carte) :
  // un calcul n'est jamais présenté comme l'horaire publié par la mosquée.
  const showMosque = mosqueKind !== null && !!settings.mosqueName;
  const mosqueMissing = settings.source === "mosque" && !!settings.mosqueName && !mosqueKind;
  const needsCalibration =
    mosqueKind === "calc" ||
    (!!mosqueKind &&
      mosqueKind !== "calendar" &&
      mosqueKind !== "derived" &&
      isCalibrationOld(
        mosqueKind === "calibrated" || (mosqueKind === "shared" && !settings.mosqueCorrection)
          ? settings.mosqueCalc
          : getCorrection(settings, "derived"),
      ));
  const place =
    settings.mode === "auto" && settings.latitude != null ? "Ma position" : settings.city;

  return (
    <AppShell
      title="Horaires de prière"
      subtitle="مواقيت الصلاة"
      settingsSearch={{ section: "horaires" }}
    >
      <div className="space-y-4">
        <Link
          to="/parametres"
          search={{ section: "horaires" }}
          className="surface-card flex items-center gap-3 px-5 py-4 transition active:scale-[0.99]"
        >
          {showMosque ? (
            <Building2 className="size-5 shrink-0 text-primary" />
          ) : (
            <MapPin className="size-5 shrink-0 text-muted-foreground" />
          )}
          <span className="min-w-0 flex-1">
            <span className="block text-base font-semibold text-foreground">
              {showMosque ? settings.mosqueName : place || "Ville non définie"}
            </span>
            <span className="block text-sm text-muted-foreground">
              {showMosque
                ? [settings.mosqueCity, mosqueKind === "calc" && "heures estimées"]
                    .filter(Boolean)
                    .join(" · ")
                : mosqueMissing
                  ? `Heures estimées : pas d'heures pour ${settings.mosqueName}`
                  : "Heures estimées"}
            </span>
          </span>
          <ChevronDown aria-label="Changer" className="size-6 shrink-0 text-primary" />
        </Link>

        {!isPending && (!showMosque || needsCalibration) && (
          <Link
            to="/parametres"
            search={{ section: "horaires", vue: showMosque ? "heures" : "ajouter" }}
            className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-4 text-center text-base font-semibold text-primary-foreground"
          >
            {showMosque ? (
              "Mettre les heures de ma mosquée"
            ) : (
              <>
                <Plus className="size-5" /> Ajouter ma mosquée
              </>
            )}
          </Link>
        )}

        {isPending ? (
          <div className="surface-card p-8 text-center text-sm text-muted-foreground">
            Chargement des horaires…
          </div>
        ) : isError || !timings ? (
          <div className="surface-card p-6 text-center text-sm text-muted-foreground">
            Horaires momentanément indisponibles.
          </div>
        ) : (
          <>
            {next && (
              <div className="surface-card space-y-1 p-7 text-center">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                  {PRAYER_LABELS[next.key]}
                </p>
                <p className="font-display text-6xl font-bold tabular-nums text-foreground">
                  {timings[next.key]}
                </p>
                <p className="flex items-center justify-center gap-1.5 text-base text-muted-foreground">
                  <Clock className="size-4" />
                  dans {formatCountdown(next.time.getTime() - now.getTime())}
                </p>
              </div>
            )}

            <div className="surface-card divide-y divide-border overflow-hidden">
              {PRAYER_KEYS.map((key) => (
                <div
                  key={key}
                  className={cn(
                    "flex items-center justify-between px-5 py-5",
                    next?.key === key && "bg-primary/5",
                  )}
                >
                  <span className="text-lg font-medium text-foreground">{PRAYER_LABELS[key]}</span>
                  <span className="flex items-center gap-2">
                    <span className="font-display text-3xl font-semibold tabular-nums text-foreground">
                      {timings[key]}
                    </span>
                    {next?.key === key && (
                      <span className="rounded-full bg-primary/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                        Prochaine
                      </span>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        <MoveSuggestion invite />

        <p className="text-center text-xs text-muted-foreground">
          Source : {mosqueKind ? MOSQUE_KIND_LABELS[mosqueKind] : "calcul automatique"}
        </p>
      </div>
    </AppShell>
  );
}
