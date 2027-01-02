import "server-only";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { twoFactor } from "better-auth/plugins";
import { eq } from "drizzle-orm";
import { ambilDb } from "@/bersama/database/koneksi";
import * as skema from "@/bersama/database/skema";
import { catat } from "@/fitur/riwayat/catat";
import { bacaEnvAuth } from "./env";

export const SANDI_MINIMAL = 12;
const DELAPAN_JAM = 8 * 60 * 60;

async function akunAktif(userId: string): Promise<boolean> {
  const [akun] = await ambilDb().select({ aktif: skema.user.aktif }).from(skema.user).where(eq(skema.user.id, userId));
  return akun?.aktif === true;
}

// Satu-satunya perubahan akun yang dilakukan Better Auth sendiri adalah menyalakan dua langkah.
async function catatDuaLangkah(akun: { id: string; name: string } & Record<string, unknown>): Promise<void> {
  if (akun.twoFactorEnabled !== true) return;
  await ambilDb().transaction((tx) => catat(tx, { pelakuId: akun.id, aksi: "akun.pasang_2fa", objek: akun.name }));
}

function buatAuth() {
  const { rahasia, alamat } = bacaEnvAuth();
  return betterAuth({
    appName: "SIGER Museum Lampung",
    secret: rahasia,
    baseURL: alamat,
    database: drizzleAdapter(ambilDb(), { provider: "pg", schema: skema, transaction: true }),
    emailAndPassword: { enabled: true, disableSignUp: true, minPasswordLength: SANDI_MINIMAL },
    user: {
      additionalFields: {
        peran: { type: ["staf", "kurator", "admin"], required: true, input: false },
        aktif: { type: "boolean", required: true, input: false },
      },
    },
    session: { expiresIn: DELAPAN_JAM, updateAge: 5 * 60 },
    rateLimit: {
      enabled: true,
      storage: "database",
      customRules: { "/sign-in/email": { window: 5 * 60, max: 5 } },
    },
    advanced: {
      // Reverse proxy wajib menimpa header ini; lihat scripts/database/README.md.
      ipAddress: { ipAddressHeaders: ["x-real-ip"] },
      defaultCookieAttributes: { httpOnly: true, sameSite: "lax" },
    },
    databaseHooks: {
      session: { create: { before: async (sesi) => ((await akunAktif(sesi.userId)) ? undefined : false) } },
      user: { update: { after: catatDuaLangkah } },
    },
    hooks: {
      // Tanpa ini, permintaan buatan sendiri bisa meminta kode dua langkah dilewati selama 30 hari.
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.body?.trustDevice) throw new APIError("BAD_REQUEST", { message: "Perangkat tidak bisa diingat." });
      }),
    },
    plugins: [twoFactor({ issuer: "SIGER Museum Lampung" })],
    telemetry: { enabled: false },
  });
}

let siap: ReturnType<typeof buatAuth> | undefined;

export function ambilAuth() {
  siap ??= buatAuth();
  return siap;
}
