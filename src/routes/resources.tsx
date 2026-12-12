import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/page-header";

interface Resource {
  name: string;
  url: string;
  description: string;
}

const RESOURCES: Resource[] = [
  { name: "IUCN Red List", url: "https://www.iucnredlist.org/", description: "The global authority on the extinction risk status of species." },
  { name: "WWF", url: "https://www.worldwildlife.org/", description: "World Wildlife Fund — global conservation programs and reports." },
  { name: "GBIF", url: "https://www.gbif.org/", description: "Global Biodiversity Information Facility — open species occurrence data." },
  { name: "Kaggle Ecology Datasets", url: "https://www.kaggle.com/datasets?tags=13405-ecology", description: "Open ecology datasets for research and student projects." },
  { name: "Google Scholar", url: "https://scholar.google.com/", description: "Search academic papers, theses, and citations." },
  { name: "UNEP", url: "https://www.unep.org/", description: "United Nations Environment Programme — global environmental policy." },
  { name: "National Geographic", url: "https://www.nationalgeographic.com/animals/", description: "Long-form science and wildlife journalism." },
];

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources" },
      {
        name: "description",
        content:
          "Curated conservation and research resources: IUCN Red List, WWF, GBIF, Kaggle datasets, Google Scholar, UNEP, and more.",
      },
      { property: "og:title", content: "Resources — WCRN Conservation Links" },
      { property: "og:description", content: "Curated conservation and research links." },
    ],
  }),
  component: ResourcesPage,
});

function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Where to go next"
        description="Trusted external sources for conservation data, research, and reading."
      />

      <section className="container-wcrn py-12">
        <ul className="divide-y rounded-lg border bg-card shadow-sm">
          {RESOURCES.map((r) => (
            <li key={r.url}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between gap-4 p-5 transition-colors hover:bg-secondary"
              >
                <div>
                  <p className="text-base font-semibold" style={{ color: "var(--brand-green)" }}>
                    {r.name}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{r.description}</p>
                </div>
                <ExternalLink size={18} className="mt-1 shrink-0" style={{ color: "var(--brand-accent)" }} />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
