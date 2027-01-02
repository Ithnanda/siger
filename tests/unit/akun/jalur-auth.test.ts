import { describe, expect, it } from "vitest";
import { jalurDiizinkan } from "@/fitur/akun/jalur-auth";

describe("jalurDiizinkan", () => {
  it.each([
    ["POST", "/sign-in/email"],
    ["POST", "/sign-out"],
    ["POST", "/two-factor/verify-totp"],
    ["POST", "/two-factor/verify-backup-code"],
    ["GET", "/get-session"],
  ])("%s %s dibuka", (metode, jalur) => {
    expect(jalurDiizinkan(metode, jalur)).toBe(true);
  });

  it.each([
    ["POST", "/sign-up/email"],
    ["POST", "/two-factor/enable"],
    ["POST", "/two-factor/disable"],
    ["POST", "/two-factor/generate-backup-codes"],
    ["POST", "/two-factor/get-totp-uri"],
    ["POST", "/update-user"],
    ["POST", "/change-password"],
    ["POST", "/request-password-reset"],
    ["GET", "/list-sessions"],
    ["GET", "/sign-in/email"],
    ["POST", "/sign-in/email/"],
    ["POST", "/SIGN-UP/email"],
  ])("%s %s ditutup", (metode, jalur) => {
    expect(jalurDiizinkan(metode, jalur)).toBe(false);
  });
});
