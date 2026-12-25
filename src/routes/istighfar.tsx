import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { DuaCollection } from "@/components/DuaCollection";
import { istighfarList } from "@/data/istighfar";

export const Route = createFileRoute("/istighfar")({
  head: () => ({ meta: [{ title: "Demander pardon" }, { name: "description", content: "Demandes de pardon du Coran et de la Sunna." }] }),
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
      title="Demander pardon"
      titleAr="الاستغفار"
      list={istighfarList}
      path="/istighfar"
      index={i}
      onOpen={(n) => void navigate({ to: "/istighfar", search: { i: n } })}
      sections={{ coran: "Dans le Coran", hadith: "Dans les hadiths" }}
      note="D'après « 40 formules de demande de pardon » du mufti Ahmad Khanpouri (trad. S.E.A.C, seac.re). Des formules de hadiths, seules celles vérifiées ṣaḥīḥ ou ḥasan sont reprises."
    />
  );
}
