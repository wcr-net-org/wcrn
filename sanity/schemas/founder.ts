import { defineField, defineType } from "sanity";

export default defineType({
  name: "founder",
  title: "Founder",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "title",
      title: "Role / title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({ name: "bio", type: "text", rows: 4 }),
    defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      description: "Lower numbers appear first",
    }),
  ],
  preview: { select: { title: "name", subtitle: "title", media: "image" } },
});
