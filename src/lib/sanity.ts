import { createClient, type SanityClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

/**
 * Sanity client for WCRN. Content is authored by the founders in Sanity Studio
 * and read from the site with a public, read-only client (no token).
 *
 * projectId is safe to expose on the client — it's public by design.
 * Env override: VITE_SANITY_PROJECT_ID / VITE_SANITY_DATASET.
 */
const projectId =
  (import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined) ?? "8yfl4y3l";
const dataset =
  (import.meta.env.VITE_SANITY_DATASET as string | undefined) ?? "production";

export const isSanityConfigured = Boolean(projectId);

export const sanityClient: SanityClient | null = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2024-01-01",
      useCdn: true,
    })
  : null;

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

type ImageSource = Parameters<NonNullable<typeof builder>["image"]>[0];

export function urlFor(source: ImageSource): string | null {
  if (!builder) return null;
  try {
    return builder.image(source).auto("format").url();
  } catch {
    return null;
  }
}
