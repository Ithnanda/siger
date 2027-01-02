import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

export default defineConfig({
  testDir: "tests/e2e",
  use: {
    baseURL: "http://localhost:3100",
    browserName: "chromium",
  },
  projects: [
    {
      name: "hp",
      testIgnore: "dasbor/**",
      use: { viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true },
    },
    {
      name: "web",
      testIgnore: "dasbor/**",
      use: { viewport: { width: 1440, height: 900 } },
    },
    {
      name: "dasbor",
      testMatch: "dasbor/**/*.spec.ts",
      use: { viewport: { width: 1280, height: 800 } },
    },
  ],
  // Server lama tidak dipakai ulang: di port yang sama ia membuat tes diam-diam menguji build lama.
  // Bila port terpakai, Playwright gagal dengan pesan yang jelas.
  webServer: {
    command: "npm run build && npm run start -- --port 3100",
    url: "http://localhost:3100",
    env: {
      SIGER_DB_APLIKASI: process.env.SIGER_DB_UJI_APLIKASI ?? "",
      SIGER_ALAMAT_SITUS: "http://localhost:3100",
    },
    reuseExistingServer: false,
    timeout: 300_000,
  },
});
