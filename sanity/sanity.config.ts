import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemas";

export default defineConfig({
  name: "wcrn",
  title: "WCRN — Wildlife Conservation & Research Network",
  projectId: "8yfl4y3l",
  dataset: "production",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
