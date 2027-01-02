import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          environment: "jsdom",
          setupFiles: ["./vitest.setup.ts"],
          include: ["tests/unit/**/*.test.{ts,tsx}"],
        },
      },
      {
        extends: true,
        // Paket server-only sengaja gagal di luar server Next; tes integrasi berjalan di Node biasa.
        resolve: {
          alias: { "server-only": fileURLToPath(new URL("./node_modules/server-only/empty.js", import.meta.url)) },
        },
        test: {
          name: "integrasi",
          environment: "node",
          setupFiles: ["./tests/integrasi/bantu/lingkungan.ts"],
          include: ["tests/integrasi/**/*.test.ts"],
          // Semua file memakai satu database uji, jadi tidak boleh berjalan bersamaan.
          fileParallelism: false,
        },
      },
    ],
  },
});
