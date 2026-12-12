import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { useFounders } from "@/lib/use-content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About WCRN" },
      {
        name: "description",
        content:
          "WCRN's mission, vision, and the founders behind the network. A youth-led non-profit for wildlife conservation and research.",
      },
      { property: "og:title", content: "About WCRN — Our Mission & Founders" },
      { property: "og:description", content: "Mission, vision, and founders of WCRN." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const founders = useFounders();
  return (

    <>
      <PageHeader
        eyebrow="About"
        title="Field-first conservation, built by the next generation"
        description="WCRN connects interns, researchers, and community observers into a single network for documenting and protecting wildlife."
      />

      <section className="container-wcrn grid gap-10 py-16 md:grid-cols-2">
        <div className="rounded-lg border bg-card p-8 shadow-sm">
          <p className="eyebrow">Mission</p>
          <h2 className="mt-2 text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
            Turn curiosity into conservation.
          </h2>
          <p className="mt-4 text-base leading-relaxed">
            We support young researchers and community observers with the structure,
            mentorship, and platform they need to contribute meaningful data and stories
            about the natural world.
          </p>
        </div>
        <div className="rounded-lg border bg-card p-8 shadow-sm">
          <p className="eyebrow">Vision</p>
          <h2 className="mt-2 text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
            A globally connected community for wildlife.
          </h2>
          <p className="mt-4 text-base leading-relaxed">
            A world where every observation matters — where field notes, photographs, and
            student research build one shared, living record of biodiversity.
          </p>
        </div>
      </section>

      <section
        className="border-t"
        style={{
          backgroundColor: "color-mix(in oklab, var(--brand-cream) 80%, white)",
          borderColor: "color-mix(in oklab, var(--brand-dark) 10%, transparent)",
        }}
      >
        <div className="container-wcrn py-16">
          <h2 className="section-heading mt-2">The team behind WCRN</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {founders.map((f) => (
              <article key={f.id} className="rounded-lg border bg-card p-6 shadow-sm">
                {f.imageUrl ? (
                  <img
                    src={f.imageUrl}
                    alt={f.name}
                    loading="lazy"
                    className="aspect-square w-full max-w-[220px] rounded-md object-cover"
                  />
                ) : (
                  <div
                    aria-hidden
                    className="grid aspect-square w-full max-w-[220px] place-items-center rounded-md text-xs font-semibold uppercase tracking-wider"
                    style={{
                      backgroundColor: "color-mix(in oklab, var(--brand-accent) 20%, var(--brand-cream))",
                      color: "var(--brand-green)",
                    }}
                  >
                    Photo placeholder
                  </div>
                )}
                <h3 className="mt-5 text-xl font-bold" style={{ color: "var(--brand-green)" }}>
                  {f.name}
                </h3>
                <p className="text-sm text-muted-foreground">{f.title}</p>
                <p className="mt-3 text-sm leading-relaxed opacity-80">
                  {f.bio ??
                    "Short bio placeholder — 1–3 sentences on background, focus areas, and what they contribute to WCRN."}
                </p>
              </article>
            ))}

          </div>
        </div>
      </section>
    </>
  );
}
