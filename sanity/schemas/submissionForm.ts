import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "submissionForm",
  title: "Submission Forms",
  type: "document",
  description:
    "Optional override of the website’s built-in native form. Publish only one document per form type. Never enter real applicants’ answers here; this dataset is public.",
  fields: [
    defineField({
      name: "kind",
      title: "Website form",
      type: "string",
      options: {
        list: [
          { title: "Join Us", value: "join" },
          { title: "Stories", value: "stories" },
          { title: "Gallery", value: "gallery" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "enabled",
      title: "Accept submissions",
      type: "boolean",
      initialValue: false,
      validation: (r) => r.required(),
    }),
    defineField({
      name: "title",
      title: "Form title",
      type: "string",
      validation: (r) => r.required().max(120),
    }),
    defineField({
      name: "description",
      title: "Introduction",
      type: "text",
      initialValue: "",
      validation: (r) => r.max(1500),
    }),
    defineField({
      name: "confirmation",
      title: "Confirmation message",
      type: "text",
      initialValue:
        "Thank you for contributing to WCRN. Our team will review your submission.",
      validation: (r) => r.required().max(500),
    }),
    defineField({
      name: "fields",
      title: "Additional questions",
      type: "array",
      initialValue: [],
      description:
        "Name, email, processing consent, and Gallery photograph and photo permission are always included by the website. Only add information necessary for the submission; avoid sensitive personal data.",
      validation: (r) => r.max(15),
      of: [
        defineArrayMember({
          type: "object",
          name: "question",
          fields: [
            defineField({
              name: "title",
              title: "Question",
              type: "string",
              validation: (r) => r.required().max(160),
            }),
            defineField({
              name: "type",
              title: "Answer type",
              type: "string",
              initialValue: "text",
              options: {
                list: [
                  { title: "Short answer", value: "text" },
                  { title: "Long answer", value: "textarea" },
                  { title: "Dropdown", value: "select" },
                  { title: "Single choice", value: "radio" },
                  { title: "Multiple choice", value: "checkbox" },
                ],
              },
              validation: (r) => r.required(),
            }),
            defineField({
              name: "required",
              title: "Required?",
              type: "boolean",
              initialValue: true,
              validation: (r) => r.required(),
            }),
            defineField({
              name: "help",
              title: "Help text",
              type: "string",
              validation: (r) => r.max(500),
            }),
            defineField({
              name: "options",
              title: "Answer choices",
              type: "array",
              of: [
                defineArrayMember({
                  type: "string",
                  validation: (r) => r.required().max(120),
                }),
              ],
              hidden: ({ parent }) =>
                !["select", "radio", "checkbox"].includes(parent?.type),
              validation: (r) =>
                r
                  .max(20)
                  .unique()
                  .custom((value, context) => {
                    const parent = context.parent as
                      | { type?: string }
                      | undefined;
                    return ["select", "radio", "checkbox"].includes(
                      parent?.type || "",
                    ) && !value?.length
                      ? "Add at least one choice."
                      : true;
                  }),
            }),
          ],
          preview: { select: { title: "title", subtitle: "type" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "title", subtitle: "kind" } },
});
