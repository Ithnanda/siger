import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/bersama/database/skema.ts",
  out: "./drizzle",
});
