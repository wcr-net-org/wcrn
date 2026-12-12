import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { EmbeddedForm } from "@/components/embedded-form";
import { PageHeader } from "@/components/page-header";
import { useGallery } from "@/lib/use-content";
import { useSiteSettings } from "@/lib/site-settings";

const PAGE_SIZE = 12;

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery" },
      {
        name: "description",
        content:
          "Community-submitted wildlife captures curated by WCRN. Species, location, date, and photographer credit for every entry.",
      },
      { property: "og:title", content: "Gallery — WCRN Wildlife Captures" },
      {
        property: "og:description",
        content: "Community-submitted wildlife captures curated by WCRN.",
      },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const gallery = useGallery();
  const { submitCaptureFormUrl } = useSiteSettings();
  const [shown, setShown] = useState(PAGE_SIZE);
  const visible = gallery.slice(0, shown);


  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Community wildlife captures"
        description="Photographs contributed by the WCRN community. Placeholders shown until real submissions are loaded."
      />

      <section className="container-wcrn py-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((g) => (
            <figure key={g.id} className="overflow-hidden rounded-lg border bg-card shadow-sm">
              {g.imageUrl ? (
                <img
                  src={g.imageUrl}
                  alt={g.species}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              ) : (
                <div
                  className="aspect-square w-full"
                  style={{ backgroundColor: g.colorSeed }}
                  aria-label={`Placeholder tile for ${g.species}`}
                />
              )}

              <figcaption className="p-3">
                <p className="text-sm font-semibold" style={{ color: "var(--brand-green)" }}>
                  {g.species}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {g.location} · {new Date(g.date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">📷 {g.photographer}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {shown < gallery.length && (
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
        className="mt-6 border-t"
        style={{
          backgroundColor: "color-mix(in oklab, var(--brand-cream) 80%, white)",
          borderColor: "color-mix(in oklab, var(--brand-dark) 10%, transparent)",
        }}
      >
        <div className="container-wcrn py-14 text-center">
          <h2 className="section-heading">Submit a Wildlife Capture</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Photographs are reviewed by the WCRN team before appearing in the public
            gallery.
          </p>
          <div className="mt-8">
            <EmbeddedForm kind="gallery" url={submitCaptureFormUrl} title="WCRN wildlife capture submission form" />
          </div>
        </div>
      </section>
    </>
  );
}
