import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { DuaCollection } from "@/components/DuaCollection";
import { duasProphete } from "@/data/duas-prophete";

export const Route = createFileRoute("/duas-prophete")({
  head: () => ({ meta: [{ title: "Duʿāʾ du Prophète ﷺ" }, { name: "description", content: "Invocations du Prophète ﷺ avec leurs sources." }] }),
  validateSearch: (search: Record<string, unknown>): { i?: number } => ({
    i: search["i"] !== undefined ? Number(search["i"]) : undefined,
  }),
  component: Page,
});

function Page() {
  const { i } = Route.useSearch();
  const navigate = useNavigate();
  return (
    <DuaCollection
      title="Duʿāʾ du Prophète ﷺ"
      titleAr="أدعية النبي ﷺ"
      list={duasProphete}
      path="/duas-prophete"
      index={i}
      onOpen={(n) => void navigate({ to: "/duas-prophete", search: { i: n } })}
      note="Recueils de ʿAbd al-Muḥsin al-ʿAbbâd (« Adʿiyat an-Nabî ﷺ ») et de ʿAbd ar-Razzâq al-Badr (« Jawâmiʿ min adʿiyat an-Nabî ﷺ »). Références et degrés : ceux des livres. Traductions en brouillon, à relire."
    />
  );
}
