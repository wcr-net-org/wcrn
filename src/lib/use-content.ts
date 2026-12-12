import { useQuery } from "@tanstack/react-query";
import { isSanityConfigured, sanityClient, urlFor } from "./sanity";
import {
  demoFounders,
  demoGallery,
  demoProjects,
  demoResearch,
  demoStories,
  type Founder,
  type GalleryEntry,
  type Project,
  type ResearchPaper,
  type Story,
  type TopicTag,
} from "./content";

/**
 * Content hooks. Each hook queries Sanity via GROQ; if Sanity is not
 * configured, a query errors, or the result is empty, the bundled demo
 * content is returned so the site never renders a blank section.
 */

const QUERY_OPTS = {
  staleTime: 5 * 60 * 1000,
  gcTime: 30 * 60 * 1000,
  retry: 1,
  refetchOnWindowFocus: false,
} as const;

function fallback<T>(remote: T[] | undefined, demo: T[]): T[] {
  return Array.isArray(remote) && remote.length > 0 ? remote : demo;
}

// ---------- Research ----------
const RESEARCH_GROQ = `*[_type == "research"] | order(coalesce(date, _createdAt) desc){
  "id": _id,
  title,
  author,
  "date": coalesce(date, _createdAt),
  topic,
  excerpt,
  paperUrl
}`;

export function useResearch(): ResearchPaper[] {
  const q = useQuery({
    queryKey: ["sanity", "research"],
    queryFn: async () =>
      (await sanityClient!.fetch<ResearchPaper[]>(RESEARCH_GROQ)) ?? [],
    enabled: isSanityConfigured,
    ...QUERY_OPTS,
  });
  return fallback(q.data, demoResearch);
}

// ---------- Stories ----------
const STORY_GROQ = `*[_type == "story"] | order(_createdAt desc){
  "id": _id,
  title,
  author,
  role,
  excerpt
}`;

export function useStories(): Story[] {
  const q = useQuery({
    queryKey: ["sanity", "stories"],
    queryFn: async () =>
      (await sanityClient!.fetch<Story[]>(STORY_GROQ)) ?? [],
    enabled: isSanityConfigured,
    ...QUERY_OPTS,
  });
  return fallback(q.data, demoStories);
}

// ---------- Gallery ----------
type GallerySanity = Omit<GalleryEntry, "colorSeed" | "imageUrl"> & {
  image?: unknown;
  colorSeed?: string;
};
const GALLERY_GROQ = `*[_type == "galleryEntry"] | order(coalesce(date, _createdAt) desc){
  "id": _id,
  species,
  location,
  "date": coalesce(date, _createdAt),
  photographer,
  colorSeed,
  image
}`;

const FALLBACK_TINT = "hsl(140 30% 40%)";

export function useGallery(): GalleryEntry[] {
  const q = useQuery({
    queryKey: ["sanity", "gallery"],
    queryFn: async () => {
      const rows =
        (await sanityClient!.fetch<GallerySanity[]>(GALLERY_GROQ)) ?? [];
      return rows.map<GalleryEntry>((r) => ({
        id: r.id,
        species: r.species,
        location: r.location,
        date: r.date,
        photographer: r.photographer,
        colorSeed: r.colorSeed ?? FALLBACK_TINT,
        imageUrl: r.image ? urlFor(r.image as never) ?? undefined : undefined,
      }));
    },
    enabled: isSanityConfigured,
    ...QUERY_OPTS,
  });
  return fallback(q.data, demoGallery);
}

// ---------- Projects ----------
const PROJECT_GROQ = `*[_type == "project"] | order(_createdAt desc){
  "id": _id,
  title,
  status,
  description
}`;

export function useProjects(): Project[] {
  const q = useQuery({
    queryKey: ["sanity", "projects"],
    queryFn: async () =>
      (await sanityClient!.fetch<Project[]>(PROJECT_GROQ)) ?? [],
    enabled: isSanityConfigured,
    ...QUERY_OPTS,
  });
  return fallback(q.data, demoProjects);
}

// ---------- Founders ----------
type FounderSanity = Omit<Founder, "imageUrl"> & { image?: unknown };
const FOUNDER_GROQ = `*[_type == "founder"] | order(coalesce(order, 999) asc, _createdAt asc){
  "id": _id,
  name,
  title,
  bio,
  image
}`;

export function useFounders(): Founder[] {
  const q = useQuery({
    queryKey: ["sanity", "founders"],
    queryFn: async () => {
      const rows =
        (await sanityClient!.fetch<FounderSanity[]>(FOUNDER_GROQ)) ?? [];
      return rows.map<Founder>((r) => ({
        id: r.id,
        name: r.name,
        title: r.title,
        bio: r.bio,
        imageUrl: r.image ? urlFor(r.image as never) ?? undefined : undefined,
      }));
    },
    enabled: isSanityConfigured,
    ...QUERY_OPTS,
  });
  return fallback(q.data, demoFounders);
}

export type { TopicTag };
