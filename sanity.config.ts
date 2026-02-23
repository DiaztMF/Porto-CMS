import { defineConfig } from "sanity";
import { deskTool } from "sanity/desk"; // Sanity menggunakan deskTool untuk mengelola konten
import { schema } from "./src/sanity/schema";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;

export default defineConfig({
  name: "default",
  title: "Portfolio Studio",
  projectId,
  dataset,
  basePath: "/studio", // Sanity Studio akan diakses di /studio
  plugins: [deskTool()],
  schema,
});
