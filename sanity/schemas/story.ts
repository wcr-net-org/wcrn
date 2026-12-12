import { defineField, defineType } from "sanity";

export default defineType({
  name: "story",
  title: "Story",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "author", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "role",
      title: "Author role",
      type: "string",
      description: "e.g. Research Intern, Community Contributor, Field Volunteer",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short summary",
      type: "text",
      rows: 4,
      validation: (r) => r.required().max(400),
    }),
  ],
  preview: { select: { title: "title", subtitle: "author" } },
});
