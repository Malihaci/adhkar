import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Pencil, PenLine, Plus, Trash2 } from "lucide-react";
import { LangToggle, useAdhkarLang } from "@/components/LangToggle";
import { HUB_COLORS, HubCardBody, HubGrid, hubCardClass } from "@/components/HubCard";
import { useSmartBack } from "@/lib/nav";
import { useLocalState } from "@/lib/storage";

export const Route = createFileRoute("/mes-duas")({
  head: () => ({
    meta: [
      { title: "Mes duʿāʾ" },
      { name: "description", content: "Enregistre tes propres duʿāʾ, sur ton téléphone." },
    ],
  }),
  component: MesDuasPage,
});

/** Duʿāʾ saisi par la personne. Gardé sur l'appareil seulement (localStorage). */
interface MyDua {
  id: string;
  title: string;
  text: string;
  /** Traduction ou sens, facultatif. */
  translation: string;
}

const hasArabic = (s: string) => /[\u0600-\u06FF]/.test(s);

function MesDuasPage() {
  const goBack = useSmartBack("/");
  const [lang, setLang] = useAdhkarLang();
  const arUi = lang === "ar";
  const [items, setItems] = useLocalState<MyDua[]>("adhkar:mes-duas", []);
  /** null = liste ; "new" = ajout ; sinon id du duʿāʾ en modification. */
  const [editing, setEditing] = useState<string | "new" | null>(null);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [translation, setTranslation] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const startEdit = (d: MyDua | null) => {
    setEditing(d ? d.id : "new");
    setTitle(d?.title ?? "");
    setText(d?.text ?? "");
    setTranslation(d?.translation ?? "");
  };
  const save = () => {
    const body = text.trim();
    if (!body) return;
    const entry: MyDua = {
      id: editing && editing !== "new" ? editing : `mine-${Date.now()}`,
      title: title.trim() || body.split(/\s+/).slice(0, 5).join(" "),
      text: body,
      translation: translation.trim(),
    };
    setItems(editing === "new" ? [entry, ...items] : items.map((x) => (x.id === entry.id ? entry : x)));
    setEditing(null);
  };
  const remove = (id: string) => {
    if (window.confirm("Supprimer ce duʿāʾ ?")) setItems(items.filter((x) => x.id !== id));
  };

  return (
    <div className="mx-auto min-h-[100dvh] max-w-2xl bg-background px-4 pb-28 pt-4">
      <header dir={arUi ? "rtl" : "ltr"} className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={editing ? () => setEditing(null) : openId ? () => setOpenId(null) : goBack}
          aria-label="Retour"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-border"
        >
          <ArrowLeft className={`size-5 ${arUi ? "rotate-180" : ""}`} />
        </button>
        <div className="min-w-0 flex-1">
          {arUi ? (
            <h1 lang="ar" className="font-arabic text-2xl font-semibold leading-[2]">أدعيتي</h1>
          ) : (
            <h1 className="font-display text-xl font-semibold">Mes duʿāʾ</h1>
          )}
        </div>
        <LangToggle lang={lang} onChange={setLang} />
      </header>

      {editing ? (
        <section className="space-y-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Titre (facultatif)"
            className="h-12 w-full rounded-xl border border-border bg-card px-3 text-base outline-none focus:border-primary"
          />
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            dir="auto"
            lang={hasArabic(text) ? "ar" : undefined}
            placeholder="Ton duʿāʾ (en arabe ou en français : saisis-le ou colle-le)"
            className={`w-full rounded-xl border border-border bg-card p-3 outline-none focus:border-primary ${hasArabic(text) ? "font-arabic text-xl leading-[2.2]" : "text-base"}`}
          />
          <textarea
            value={translation}
            onChange={(e) => setTranslation(e.target.value)}
            rows={3}
            placeholder="Traduction ou sens (facultatif)"
            className="w-full rounded-xl border border-border bg-card p-3 text-base outline-none focus:border-primary"
          />
          <button
            type="button"
            onClick={save}
            disabled={!text.trim()}
            className="flex h-12 w-full items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-base font-bold text-primary disabled:opacity-40"
          >
            Enregistrer
          </button>
        </section>
      ) : (
        <>
          {!openId && <button
            type="button"
            onClick={() => startEdit(null)}
            className="mb-4 flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-primary/25 bg-primary/10 text-base font-bold text-primary"
          >
            <Plus className="size-5" /> Ajouter un duʿāʾ
          </button>}
          {(() => {
            const d = items.find((x) => x.id === openId);
            if (d) {
              const ar = hasArabic(d.text);
              return (
                <div className="surface-card space-y-3 rounded-2xl px-4 py-4">
                  <h2 className="text-[1.0625rem] font-semibold text-foreground">{d.title}</h2>
                  <p
                    dir="auto"
                    lang={ar ? "ar" : undefined}
                    className={`whitespace-pre-wrap text-foreground ${ar ? "font-arabic text-2xl leading-[2.3]" : "text-base leading-relaxed"}`}
                  >
                    {d.text}
                  </p>
                  {d.translation && (
                    <p className="whitespace-pre-wrap border-t border-border pt-3 text-base leading-relaxed text-foreground">
                      {d.translation}
                    </p>
                  )}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(d)}
                      className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-border text-sm font-semibold"
                    >
                      <Pencil className="size-4" /> Modifier
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        remove(d.id);
                        setOpenId(null);
                      }}
                      className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-border text-sm font-semibold text-destructive"
                    >
                      <Trash2 className="size-4" /> Supprimer
                    </button>
                  </div>
                </div>
              );
            }
            if (items.length === 0)
              return (
                <p className="px-2 text-center text-sm leading-relaxed text-muted-foreground">
                  Aucun duʿāʾ pour l'instant. Ce que tu enregistres reste sur ce téléphone.
                </p>
              );
            return (
              <div dir={arUi ? "rtl" : "ltr"}>
                <HubGrid>
                  {items.map((it, n) => {
                    const itAr = hasArabic(it.title);
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => setOpenId(it.id)}
                        className={`${hubCardClass} h-full min-h-[6.5rem] justify-center`}
                      >
                        <HubCardBody
                          label={it.title}
                          arabic={itAr ? it.title : undefined}
                          color={HUB_COLORS[n % HUB_COLORS.length]}
                          icon={<PenLine />}
                          lang={arUi && !itAr ? undefined : lang}
                        />
                      </button>
                    );
                  })}
                </HubGrid>
              </div>
            );
          })()}
        </>
      )}
    </div>
  );
}
