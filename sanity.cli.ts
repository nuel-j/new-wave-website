import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  project: {
    basePath: "/studio",
  },
  api: {
    projectId: "o9wcuk9w",
    dataset: "production",
  },
});
