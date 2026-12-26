import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { DuaCollection } from "@/components/DuaCollection";
import { DUA_PROPHETE_THEMES, duasProphete } from "@/data/duas-prophete";

export const Route = createFileRoute("/duas-prophete")({
  head: () => ({ meta: [{ title: "Duʿāʾ du Prophète ﷺ" }, { name: "description", content: "Invocations du Prophète ﷺ avec leurs sources." }] }),
  validateSearch: (search: Record<string, unknown>): { t?: string; i?: number; d?: string } => ({
    d: typeof search["d"] === "string" ? search["d"] : undefined,
    t: typeof search["t"] === "string" ? search["t"] : undefined,
    i: search["i"] !== undefined ? Number(search["i"]) : undefined,
  }),
  component: Page,
});

function Page() {
  const { t, i, d } = Route.useSearch();
  const navigate = useNavigate();
  return (
    <DuaCollection
      title="Duʿāʾ du Prophète ﷺ"
      titleAr="أدعية النبي ﷺ"
      list={duasProphete}
      path="/duas-prophete"
      theme={t}
      index={i}
      dhikrId={d}
      onNavigate={(search) => void navigate({ to: "/duas-prophete", search })}
      sections={DUA_PROPHETE_THEMES}
      note="Recueil unique tiré des livres d'adʿiya, sans doublons. Les invocations faibles (ḍaʿīf) sont signalées : ne les attribue pas avec certitude au Prophète ﷺ. Traductions en brouillon, à relire. Les invocations du Coran sont dans « Duʿāʾ du Coran »."
    />
  );
}
