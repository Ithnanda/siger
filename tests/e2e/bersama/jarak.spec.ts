import { expect, test } from "@playwright/test";

// Desain galeri hidup 5.6: jarak antarbagian HP 64, web 128. Dua bagian berlatar sama yang berurutan
// tidak boleh sama-sama memberi jarak atas dan bawah, karena celahnya jadi dua kali lipat.
const JARAK = { hp: 64, web: 128 } as const;

// Animasi muncul menggeser kotak, jadi jarak diukur tanpa gerak.
test.use({ contextOptions: { reducedMotion: "reduce" } });

for (const alamat of ["/", "/museum"]) {
  test(`${alamat}: celah antara dua bagian berlatar sama mengikuti jarak antarbagian`, async ({ page }, info) => {
    await page.goto(alamat);

    const celah = await page.evaluate(() => {
      // Elemen yang diputar atau digeser menonjol keluar dari kotak tata letaknya;
      // kotak induknya sudah mewakili tempatnya dalam tata letak.
      const tanpaUbahBentuk = (gaya: CSSStyleDeclaration) =>
        [gaya.transform, gaya.rotate, gaya.translate, gaya.scale].every((nilai) => nilai === "none");
      const terlihat = (el: Element) => {
        const gaya = getComputedStyle(el);
        return el.getBoundingClientRect().height > 0 && gaya.visibility !== "hidden" && tanpaUbahBentuk(gaya);
      };
      const isiTerlihat = (el: Element) => [el, ...el.querySelectorAll("*")].filter(terlihat).map((e) => e.getBoundingClientRect());
      const bagian = [...document.querySelector("main")!.children].filter(terlihat);

      const hasil: number[] = [];
      let sebelum: Element | null = null;
      for (const sesudah of bagian) {
        if (sebelum && getComputedStyle(sebelum).backgroundColor === getComputedStyle(sesudah).backgroundColor) {
          const bawah = Math.max(...isiTerlihat(sebelum).slice(1).map((k) => k.bottom));
          const atas = Math.min(...isiTerlihat(sesudah).slice(1).map((k) => k.top));
          hasil.push(Math.round(atas - bawah));
        }
        sebelum = sesudah;
      }
      return hasil;
    });

    expect(celah.length).toBeGreaterThan(0);
    for (const nilai of celah) expect(nilai).toBe(JARAK[info.project.name as keyof typeof JARAK]);
  });
}
