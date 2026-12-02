import { defineConfig } from "sanity";
import { structureTool, type StructureBuilder } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

const studioStructure = (S: StructureBuilder) =>
  S.list()
    .title("New Wave")
    .items([
      S.listItem()
        .id("homepage")
        .title("Homepage")
        .child(S.document().schemaType("homepage").documentId("homepage")),
      S.listItem()
        .id("aboutPage")
        .title("About page")
        .child(S.document().schemaType("aboutPage").documentId("aboutPage")),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !["homepage", "aboutPage"].includes(item.getId() ?? ""),
      ),
    ]);

export default defineConfig({
  name: "new-wave",
  title: "New Wave",
  basePath: "/studio",
  projectId: "o9wcuk9w",
  dataset: "production",
  plugins: [structureTool({ structure: studioStructure })],
  schema: { types: schemaTypes },
});
