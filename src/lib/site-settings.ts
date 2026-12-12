import { useQuery } from "@tanstack/react-query";
import { isSanityConfigured, sanityClient, urlFor } from "./sanity";
import { socialUrl } from "./public-links";

/**
 * Global site settings (logo, contact, social, form URLs).
 * Authored in Sanity as a single `siteSettings` document; the values below are
 * the launch defaults used until that document exists or a field is left blank.
 */
export interface SiteSettings {
  logoUrl?: string;
  contactEmail: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  joinFormUrl?: string;
  submitStoryFormUrl?: string;
  submitCaptureFormUrl?: string;
}

export const defaultSiteSettings: SiteSettings = {
  logoUrl: "/favicon.ico",
  contactEmail: "wcr.net.org@gmail.com",
  instagramUrl: "https://www.instagram.com/wcrn.official/",
  linkedinUrl:
    "https://www.linkedin.com/company/wildlife-conservation-research-network/posts/?feedView=all",
  joinFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSeANog-OuZiV-7g_GnAne6HXP6yj1rpNwdOKOKKBLIhLmihVQ/closedform",
};

const SETTINGS_GROQ = `*[_type == "siteSettings"][0]{
  logo,
  contactEmail,
  instagramUrl,
  linkedinUrl,
  joinFormUrl,
  submitStoryFormUrl,
  submitCaptureFormUrl
}`;

type SettingsSanity = Omit<SiteSettings, "logoUrl"> & { logo?: unknown };

function clean(value?: string | null): string | undefined {
  const v = value?.trim();
  return v && v.length > 0 ? v : undefined;
}

export function useSiteSettings(): SiteSettings {
  const q = useQuery({
    queryKey: ["sanity", "siteSettings"],
    queryFn: async () =>
      (await sanityClient!.fetch<SettingsSanity | null>(SETTINGS_GROQ)) ?? null,
    enabled: isSanityConfigured,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });

  const r = q.data;
  if (!r) return defaultSiteSettings;

  const logoFromCms: string | undefined = r.logo
    ? urlFor(r.logo as never) || undefined
    : undefined;

  return {
    logoUrl: logoFromCms || defaultSiteSettings.logoUrl,
    contactEmail: clean(r.contactEmail) ?? defaultSiteSettings.contactEmail,
    instagramUrl: socialUrl(clean(r.instagramUrl), "instagram") ?? defaultSiteSettings.instagramUrl,
    linkedinUrl: socialUrl(clean(r.linkedinUrl), "linkedin") ?? defaultSiteSettings.linkedinUrl,
    joinFormUrl: clean(r.joinFormUrl) ?? defaultSiteSettings.joinFormUrl,
    submitStoryFormUrl:
      clean(r.submitStoryFormUrl) ?? defaultSiteSettings.submitStoryFormUrl,
    submitCaptureFormUrl:
      clean(r.submitCaptureFormUrl) ?? defaultSiteSettings.submitCaptureFormUrl,
  };
}
