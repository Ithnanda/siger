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
      use: { viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true },
    },
    {
      name: "web",
      use: { viewport: { width: 1440, height: 900 } },
    },
  ],
  webServer: {
    command: "npm run build && npm run start -- --port 3100",
    url: "http://localhost:3100",
    // Tidak memakai ulang server yang sudah jalan: server lama di port 3100 membuat tes diam-diam
    // menguji build lama. Bila port terpakai, Playwright gagal dengan pesan yang jelas.
    reuseExistingServer: false,
    timeout: 300_000,
  },
});
