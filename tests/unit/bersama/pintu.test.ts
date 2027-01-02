import { describe, expect, it } from "vitest";
import { bacaPintu, ruteDasbor } from "@/bersama/keamanan/pintu";

describe("bacaPintu", () => {
  it("membuka dasbor hanya untuk nilai yang persis", () => {
    expect(bacaPintu("dasbor")).toBe("dasbor");
  });

  it.each([undefined, "", "Dasbor", "dashboard", " dasbor"])("menganggap %j sebagai publik", (nilai) => {
    expect(bacaPintu(nilai)).toBe("publik");
  });
});

describe("ruteDasbor", () => {
  it.each(["/admin", "/admin/akun", "/api/auth", "/api/auth/sign-in/email"])("mengenali %s", (alamat) => {
    expect(ruteDasbor(alamat)).toBe(true);
  });

  it.each(["/", "/koleksi", "/administrasi", "/api/authx"])("tidak mengenali %s", (alamat) => {
    expect(ruteDasbor(alamat)).toBe(false);
  });
});
