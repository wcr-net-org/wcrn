import { createFileRoute } from "@tanstack/react-router";
import { EmbeddedForm } from "@/components/embedded-form";
import { PageHeader } from "@/components/page-header";
import { useStories } from "@/lib/use-content";
import { useSiteSettings } from "@/lib/site-settings";

export const Route = createFileRoute("/stories")({
  head: () => ({
    meta: [
      { title: "Stories" },
      {
        name: "description",
        content:
          "Intern experiences and community wildlife-encounter stories from the WCRN network.",
      },
      { property: "og:title", content: "Stories — WCRN Field Voices" },
      { property: "og:description", content: "Field stories from interns and the WCRN community." },
    ],
  }),
  component: StoriesPage,
});

function StoriesPage() {
  const stories = useStories();
  const { submitStoryFormUrl } = useSiteSettings();
  return (
    <>

      <PageHeader
        eyebrow="Stories"
        title="Voices from the field"
        description="Intern experiences and community wildlife-encounter stories, added weekly."
      />

      <section className="container-wcrn py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {stories.map((s) => (
            <article key={s.id} className="rounded-lg border bg-card p-6 shadow-sm">

              <p className="eyebrow">{s.role}</p>
              <h3 className="mt-2 text-xl font-semibold leading-snug" style={{ color: "var(--brand-green)" }}>
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed">{s.excerpt}</p>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">— {s.author}</p>
                <button
                  type="button"
                  className="text-sm font-semibold"
                  style={{ color: "var(--brand-accent)" }}
                >
                  Read more →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="border-t"
        style={{
          backgroundColor: "color-mix(in oklab, var(--brand-cream) 80%, white)",
          borderColor: "color-mix(in oklab, var(--brand-dark) 10%, transparent)",
        }}
      >
        <div className="container-wcrn py-14 text-center">
          <h2 className="section-heading">Submit a Story</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Share your experience with the network. Submissions are reviewed before
            publishing — nothing goes live automatically.
          </p>
          <div className="mt-8">
            <EmbeddedForm kind="stories" url={submitStoryFormUrl} title="WCRN story submission form" />
          </div>
        </div>
      </section>
    </>
  );
}
