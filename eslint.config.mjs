import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    ".next-dasbor/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Hasil Playwright, dihapus dan dibuat ulang setiap tes browser berjalan.
    "test-results/**",
    "playwright-report/**",
    // Skill pihak ketiga yang dipasang lokal (tidak masuk git), bukan kode aplikasi.
    ".claude/skills/**",
  ]),
]);

export default eslintConfig;
