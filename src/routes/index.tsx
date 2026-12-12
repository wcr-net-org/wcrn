import { createFileRoute, Link } from "@tanstack/react-router";
import { ResearchCard } from "@/components/research-card";
import { HeroMedia } from "@/components/hero-media";
import { useSiteSettings } from "@/lib/site-settings";
import { ArrowRight, Instagram, Linkedin } from "lucide-react";
import { useResearch, useStories, useGallery, useProjects } from "@/lib/use-content";


export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "preload", as: "image", href: "/hero-poster.jpeg" }],
    meta: [
      { title: "WCRN" },
      {
        name: "description",
        content:
          "A global community documenting, researching, and protecting wildlife. Read intern research, community stories, and view submitted wildlife captures.",
      },
      { property: "og:title", content: "WCRN — Wildlife Conservation & Research Network" },
      {
        property: "og:description",
        content: "A global community documenting, researching, and protecting wildlife.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const research = useResearch().slice(0, 3);
  const stories = useStories().slice(0, 2);
  const gallery = useGallery().slice(0, 6);
  const projects = useProjects().slice(0, 3);
  const { instagramUrl, linkedinUrl } = useSiteSettings();

  return (
    <>
      {/* Hero with looping video background */}
      <section className="relative overflow-hidden bg-brand-dark" style={{ color: "var(--brand-cream)" }}>
        <HeroMedia />

        {/* Brand-dark gradient overlay for text contrast */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in oklab, var(--brand-dark) 82%, transparent) 0%, color-mix(in oklab, var(--brand-dark) 55%, transparent) 55%, color-mix(in oklab, var(--brand-green) 55%, transparent) 100%)",
          }}
        />

        <div className="container-wcrn relative py-24 md:py-32">
          <p
            className="eyebrow"
            style={{ color: "color-mix(in oklab, var(--brand-cream) 85%, transparent)" }}
          >
            Wildlife Conservation &amp; Research Network
          </p>
          <h1
            className="mt-4 max-w-4xl text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--brand-cream)",
              textShadow: "0 2px 24px color-mix(in oklab, var(--brand-dark) 60%, transparent)",
            }}
          >
            A global community documenting, researching, and protecting wildlife.
          </h1>
          <p className="mt-6 max-w-2xl text-lg opacity-90">
            WCRN is a youth-led non-profit connecting interns, researchers, and everyday
            observers into one field-first network for the natural world.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/join"
              className="inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-[1px]"
              style={{ backgroundColor: "var(--brand-cream)", color: "var(--brand-dark)" }}
            >
              Join the network <ArrowRight size={16} />
            </Link>
            <Link
              to="/research"
              className="inline-flex items-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold"
              style={{
                borderColor: "color-mix(in oklab, var(--brand-cream) 40%, transparent)",
                color: "var(--brand-cream)",
              }}
            >
              Explore research
            </Link>
          </div>
        </div>
      </section>


      {/* Research teaser */}
      <SectionShell
        eyebrow="Latest research"
        title="Intern-led papers from the field"
        cta={{ to: "/research", label: "All research" }}
      >
        <div className="grid gap-6 md:grid-cols-3">
          {research.map((r) => (
            <ResearchCard key={r.id} paper={r} />
          ))}
        </div>
      </SectionShell>

      {/* Stories teaser */}
      <SectionShell
        eyebrow="Stories"
        title="Voices from the field"
        cta={{ to: "/stories", label: "All stories" }}
        tone="cream-deep"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {stories.map((s) => (
            <article key={s.id} className="rounded-lg border bg-card p-6 shadow-sm">
              <p className="eyebrow">{s.role}</p>
              <h3 className="mt-2 text-xl font-semibold leading-snug" style={{ color: "var(--brand-green)" }}>
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed">{s.excerpt}</p>
              <p className="mt-4 text-xs text-muted-foreground">— {s.author}</p>
            </article>
          ))}
        </div>
      </SectionShell>

      {/* Gallery teaser */}
      <SectionShell
        eyebrow="Gallery"
        title="Recent community captures"
        cta={{ to: "/gallery", label: "Open gallery" }}
      >
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {gallery.map((g) => (
            <figure key={g.id} className="overflow-hidden rounded-md">
              {g.imageUrl ? (
                <img
                  src={g.imageUrl}
                  alt={g.species}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover"
                />
              ) : (
                <div
                  className="aspect-square w-full"
                  style={{ backgroundColor: g.colorSeed }}
                  role="img"
                  aria-label={`Image unavailable for ${g.species}`}
                />
              )}
              <figcaption className="mt-2 truncate text-xs text-muted-foreground">
                {g.species}
              </figcaption>
            </figure>
          ))}
        </div>
      </SectionShell>

      {/* Projects teaser */}
      <SectionShell
        eyebrow="Projects"
        title="What the network is working on"
        cta={{ to: "/projects", label: "All projects" }}
        tone="cream-deep"
      >
        <div className="grid gap-6 md:grid-cols-3">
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
              <h3 className="mt-3 text-lg font-semibold leading-snug" style={{ color: "var(--brand-green)" }}>
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed">{p.description}</p>
            </article>
          ))}
        </div>
      </SectionShell>

      {/* Social CTA */}
      <section className="container-wcrn py-16 text-center">
        <p className="eyebrow">Follow along</p>
        <h2 className="section-heading mt-2">Field notes daily on our socials</h2>
        <div className="mt-6 flex justify-center gap-4">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium"
          >
            <Instagram size={16} /> Instagram
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
        </div>
      </section>
    </>
  );
}

function SectionShell({
  eyebrow,
  title,
  cta,
  children,
  tone = "cream",
}: {
  eyebrow: string;
  title: string;
  cta: { to: string; label: string };
  children: React.ReactNode;
  tone?: "cream" | "cream-deep";
}) {
  return (
    <section
      className="border-b"
      style={{
        backgroundColor: tone === "cream-deep" ? "color-mix(in oklab, var(--brand-cream) 80%, white)" : "var(--brand-cream)",
        borderColor: "color-mix(in oklab, var(--brand-dark) 10%, transparent)",
      }}
    >
      <div className="container-wcrn py-16 md:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="section-heading mt-2">{title}</h2>
          </div>
          <Link
            to={cta.to}
            className="inline-flex items-center gap-1 text-sm font-semibold"
            style={{ color: "var(--brand-accent)" }}
          >
            {cta.label} <ArrowRight size={14} />
          </Link>
        </div>
        {children}
      </div>
    </section>
  );
}

