import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ResearchCard } from "@/components/research-card";
import { PageHeader } from "@/components/page-header";
import { TOPIC_TAGS, type TopicTag } from "@/lib/content";
import { useResearch } from "@/lib/use-content";


export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research" },
      {
        name: "description",
        content:
          "Read intern-led research papers from WCRN across marine, megafauna, birds, and more.",
      },
      { property: "og:title", content: "Research — WCRN Intern Papers" },
      { property: "og:description", content: "Intern-led research papers published through WCRN." },
    ],
  }),
  component: ResearchPage,
});

const PAGE_SIZE = 6;

function ResearchPage() {
  const research = useResearch();
  const [topic, setTopic] = useState<TopicTag | "All">("All");
  const [shown, setShown] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () => (topic === "All" ? research : research.filter((r) => r.topic === topic)),
    [topic, research],
  );
  const visible = filtered.slice(0, shown);


  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Intern research papers"
        description="A growing library of field studies contributed by WCRN research interns. Filter by topic to explore."
      />

      <section className="container-wcrn py-10">
        <div className="flex flex-wrap gap-2">
          {(["All", ...TOPIC_TAGS] as const).map((t) => {
            const active = t === topic;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setTopic(t);
                  setShown(PAGE_SIZE);
                }}
                className="rounded-full border px-4 py-1.5 text-sm font-medium transition-colors"
                style={
                  active
                    ? { backgroundColor: "var(--brand-accent)", color: "var(--brand-cream)", borderColor: "var(--brand-accent)" }
                    : { backgroundColor: "transparent", color: "var(--brand-green)" }
                }
              >
                {t}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((r) => (
            <ResearchCard key={r.id} paper={r} />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-8 text-center text-sm text-muted-foreground">
            No papers in this topic yet.
          </p>
        )}

        {shown < filtered.length && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShown((n) => n + PAGE_SIZE)}
              className="rounded-md border px-5 py-2 text-sm font-semibold"
              style={{ borderColor: "var(--brand-accent)", color: "var(--brand-accent)" }}
            >
              Load more
            </button>
          </div>
        )}
      </section>

      <section
        className="mt-8 border-t"
        style={{
          backgroundColor: "color-mix(in oklab, var(--brand-cream) 80%, white)",
          borderColor: "color-mix(in oklab, var(--brand-dark) 10%, transparent)",
        }}
      >
        <div className="container-wcrn py-14 text-center">
          <h2 className="section-heading">Join as a Research Intern</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Contribute a field study to the WCRN library. Applications are reviewed on a
            rolling basis.
          </p>
          <Link
            to="/join"
            className="mt-6 inline-flex items-center rounded-md px-5 py-3 text-sm font-semibold"
            style={{ backgroundColor: "var(--brand-accent)", color: "var(--brand-cream)" }}
          >
            Apply now
          </Link>
        </div>
      </section>
    </>
  );
}
