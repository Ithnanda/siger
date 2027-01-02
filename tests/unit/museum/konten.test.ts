import { describe, expect, test } from "vitest";
import { infoMuseum } from "@/fitur/museum/isi";
import { skemaInfoMuseum } from "@/fitur/museum/skema";

test("isi museum sementara lolos skema", () => {
  expect(skemaInfoMuseum.safeParse(infoMuseum).success).toBe(true);
});

describe("skema menolak isi yang salah", () => {
  const sah = () => structuredClone(infoMuseum);

  test.each(["", "   "])("teks kosong atau spasi saja (%j)", (kosong) => {
    expect(skemaInfoMuseum.safeParse({ ...sah(), jamBuka: kosong }).success).toBe(false);
    expect(skemaInfoMuseum.safeParse({ ...sah(), kisah: [kosong] }).success).toBe(false);
  });

  test("tanpa kisah", () => {
    expect(skemaInfoMuseum.safeParse({ ...sah(), kisah: [] }).success).toBe(false);
  });
});
