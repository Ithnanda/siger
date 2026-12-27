import { expect, test } from "@playwright/test";

test("beranda terbuka dalam bahasa Indonesia", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
});
