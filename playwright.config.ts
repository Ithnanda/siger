import { defineConfig } from "@playwright/test";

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
      reuseExistingServer: false,
      timeout: 300_000,
    },
    {
      command: "npm run start -- --port 3101",
      url: "http://localhost:3101/admin",
      env: { SIGER_PINTU: "dasbor" },
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
});
