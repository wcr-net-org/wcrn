import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  // Singleton: create exactly one of these documents.
  fields: [
    defineField({
      name: "logo",
      title: "Logo image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "contactEmail",
      title: "Contact email",
      type: "string",
      validation: (r) => r.required().email(),
    }),
    defineField({ name: "instagramUrl", title: "Instagram URL", type: "url" }),
    defineField({ name: "linkedinUrl", title: "LinkedIn URL", type: "url" }),
    defineField({
      name: "joinFormUrl",
      title: "Join Us — Google or Microsoft Forms URL",
      type: "url",
      description:
        "Optional external fallback when native email forms are not available. Use a public respondent URL, not an editor link.",
    }),
    defineField({
      name: "submitStoryFormUrl",
      title: "Submit a Story — Google or Microsoft Forms URL",
      type: "url",
      description:
        "Optional external fallback. Use a public respondent URL, not an editor link.",
    }),
    defineField({
      name: "submitCaptureFormUrl",
      title: "Submit a Capture — Google or Microsoft Forms URL",
      type: "url",
      description:
        "Optional external fallback. Use a public respondent URL, not an editor link.",
    }),
  ],
  preview: {
    select: { subtitle: "contactEmail", media: "logo" },
    prepare: ({ subtitle, media }) => ({
      title: "Site Settings",
      subtitle,
      media,
    }),
  },
});
