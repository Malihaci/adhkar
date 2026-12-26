import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { DuaCollection } from "@/components/DuaCollection";
import { istighfarList } from "@/data/istighfar";

export const Route = createFileRoute("/istighfar")({
  head: () => ({ meta: [{ title: "Demander pardon" }, { name: "description", content: "Demandes de pardon du Coran et de la Sunna." }] }),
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
      title="Demander pardon"
      titleAr="الاستغفار"
      list={istighfarList}
      path="/istighfar"
      theme={t}
      index={i}
      dhikrId={d}
      onNavigate={(search) => void navigate({ to: "/istighfar", search })}
      sections={{ coran: "Dans le Coran", hadith: "Dans les hadiths" }}
      note="D'après « 40 formules de demande de pardon » du mufti Ahmad Khanpouri (trad. S.E.A.C, seac.re). Des formules de hadiths, seules celles vérifiées ṣaḥīḥ ou ḥasan sont reprises."
    />
  );
}
