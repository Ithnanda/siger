import { describe, expect, it } from "vitest";
import { bacaPeran } from "@/fitur/akun/peran";

describe("bacaPeran", () => {
  it.each(["staf", "kurator", "admin"])("menerima %s", (peran) => {
    expect(bacaPeran(peran)).toBe(peran);
  });

  it.each([undefined, null, "", "Admin", "superadmin"])("menolak %j", (nilai) => {
    expect(bacaPeran(nilai)).toBeNull();
  });
});
