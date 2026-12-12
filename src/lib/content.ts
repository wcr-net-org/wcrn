/**
 * Demo/fallback content for WCRN.
 *
 * Once Sanity is connected (VITE_SANITY_PROJECT_ID set), replace the exported
 * getters with real GROQ queries against `sanityClient`. Structure below matches
 * the Sanity content models documented in `/sanity/README.md`.
 */

export type TopicTag = "Marine" | "Megafauna" | "Birds" | "Herpetology" | "Botany" | "Ecology";

export interface ResearchPaper {
  id: string;
  title: string;
  author: string;
  date: string; // ISO
  topic: TopicTag;
  excerpt: string;
  paperUrl?: string;
}

export interface Story {
  id: string;
  title: string;
  author: string;
  role: string;
  excerpt: string;
}

export interface GalleryEntry {
  id: string;
  species: string;
  location: string;
  date: string;
  photographer: string;
  colorSeed: string; // used to render tinted placeholder tile
  imageUrl?: string; // optional real image from Sanity
}


export interface Project {
  id: string;
  title: string;
  status: "Ongoing" | "Upcoming";
  description: string;
}

export interface Founder {
  id: string;
  name: string;
  title: string;
  bio?: string;
  imageUrl?: string;
}


export const demoResearch: ResearchPaper[] = [];

export const demoStories: Story[] = [];

export const demoGallery: GalleryEntry[] = [];

export const demoProjects: Project[] = [];

export const demoFounders: Founder[] = [];

export const TOPIC_TAGS: TopicTag[] = ["Marine", "Megafauna", "Birds", "Herpetology", "Botany", "Ecology"];
