import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { useProjects } from "@/lib/use-content";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects" },
      {
        name: "description",
        content:
          "Ongoing and upcoming WCRN projects: atlases, journals, and youth training programs.",
      },
      { property: "og:title", content: "Projects — WCRN Initiatives" },
      { property: "og:description", content: "Current and upcoming WCRN conservation projects." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const projects = useProjects();
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="What we're building"
        description="Ongoing and upcoming initiatives run by the WCRN network."
      />

      <section className="container-wcrn py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (

            <article key={p.id} className="rounded-lg border bg-card p-6 shadow-sm">
              <span
                className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider"
                style={
                  p.status === "Ongoing"
                    ? { backgroundColor: "color-mix(in oklab, var(--brand-accent) 18%, transparent)", color: "var(--brand-accent)" }
                    : { backgroundColor: "color-mix(in oklab, var(--brand-dark) 12%, transparent)", color: "var(--brand-dark)" }
                }
              >
                {p.status}
              </span>
              <h3 className="mt-3 text-xl font-bold leading-snug" style={{ color: "var(--brand-green)" }}>
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed">{p.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
