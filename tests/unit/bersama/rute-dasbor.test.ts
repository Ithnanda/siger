import { describe, expect, it } from "vitest";
import { ruteDasbor } from "@/bersama/keamanan/rute-dasbor";

describe("ruteDasbor", () => {
  it.each(["/admin", "/admin/akun", "/api/auth", "/api/auth/sign-in/email"])("mengenali %s", (alamat) => {
    expect(ruteDasbor(alamat)).toBe(true);
  });

  it.each(["/", "/koleksi", "/administrasi", "/api/authx"])("tidak mengenali %s", (alamat) => {
    expect(ruteDasbor(alamat)).toBe(false);
  });
});
