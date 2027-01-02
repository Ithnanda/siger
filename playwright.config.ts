import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

// Server publik sengaja berjalan tanpa database dan kunci login, seperti di VPS.
const TANPA_RAHASIA = { SIGER_PINTU: "", SIGER_DB_APLIKASI: "", SIGER_AUTH_RAHASIA: "", SIGER_ALAMAT_DASBOR: "" };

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
      use: { baseURL: "http://localhost:3101", viewport: { width: 1280, height: 800 } },
    },
  ],
  // Satu build, dua server. Dijalankan berurutan, jadi server dasbor memakai build dari server publik.
  // Server lama tidak dipakai ulang: di port yang sama ia membuat tes diam-diam menguji build lama.
  // Bila port terpakai, Playwright gagal dengan pesan yang jelas.
  webServer: [
    {
      command: "npm run build && npm run start -- --port 3100",
      url: "http://localhost:3100",
      env: TANPA_RAHASIA,
      reuseExistingServer: false,
      timeout: 300_000,
    },
    {
      command: "npm run start -- --port 3101",
      url: "http://localhost:3101/admin",
      env: {
        SIGER_PINTU: "dasbor",
        SIGER_DB_APLIKASI: process.env.SIGER_DB_UJI_APLIKASI ?? "",
        SIGER_ALAMAT_DASBOR: "http://localhost:3101",
      },
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
});
