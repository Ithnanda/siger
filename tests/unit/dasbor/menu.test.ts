import { describe, expect, it } from "vitest";
import { menuUntuk } from "@/fitur/dasbor/menu";

describe("menuUntuk", () => {
  it("memberi admin Akun dan Riwayat", () => {
    expect(menuUntuk("admin").map((m) => m.href)).toEqual(["/admin/akun", "/admin/riwayat"]);
  });

  it.each(["staf", "kurator"] as const)("tidak memperlihatkan menu admin ke %s", (peran) => {
    expect(menuUntuk(peran)).toEqual([]);
  });
});
