import { defineField, defineType } from "sanity";

export const TOPICS = [
  "Marine",
  "Megafauna",
  "Birds",
  "Herpetology",
  "Botany",
  "Ecology",
] as const;

export default defineType({
  name: "research",
  title: "Research Paper",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "author", type: "string", validation: (r) => r.required() }),
    defineField({ name: "date", title: "Publication date", type: "date" }),
    defineField({
      name: "topic",
      type: "string",
      options: { list: TOPICS.map((t) => ({ title: t, value: t })), layout: "dropdown" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short summary",
      type: "text",
      rows: 4,
      description: "Write a short summary of the paper, not its URL.",
      validation: (r) => r.required().max(400).custom((value) => /^https?:\/\/\S+$/i.test(value?.trim() ?? "") ? "Put the URL in Research paper link instead." : true),
    }),
    defineField({
      name: "paperUrl",
      title: "Research paper link",
      type: "url",
      description: "Link to the full paper (Google Docs, PDF, DOI, etc.)",
      validation: (Rule) =>
        Rule.uri({ scheme: ["http", "https"] }),
    }),
  ],
  preview: { select: { title: "title", subtitle: "author" } },
});
