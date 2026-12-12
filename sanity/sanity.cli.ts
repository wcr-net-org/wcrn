import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: { projectId: "8yfl4y3l", dataset: "production" },
  // Change this if the hostname is taken; Studio URL becomes https://<name>.sanity.studio
  studioHost: "wcrn",
});
