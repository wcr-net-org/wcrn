import { defineField, defineType } from "sanity";

export default defineType({
  name: "galleryEntry",
  title: "Gallery Entry",
  type: "document",
  fields: [
    defineField({ name: "species", type: "string", validation: (r) => r.required() }),
    defineField({ name: "location", type: "string", validation: (r) => r.required() }),
    defineField({ name: "date", title: "Date captured", type: "date" }),
    defineField({ name: "photographer", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "image",
      title: "Photograph",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "colorSeed",
      title: "Placeholder tint (optional)",
      type: "string",
      description: "CSS color used if no photo is uploaded, e.g. hsl(160 40% 40%)",
    }),
  ],
  preview: { select: { title: "species", subtitle: "location", media: "image" } },
});
