import { sql } from "drizzle-orm";
import { bigint, boolean, index, integer, jsonb, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

const waktu = (nama: string) => timestamp(nama, { withTimezone: true });
const dibuat = () => waktu("created_at").notNull().defaultNow();
const diubah = () => waktu("updated_at").notNull().defaultNow();

export const peran = pgEnum("peran", ["staf", "kurator", "admin"]);
export const jenisUndangan = pgEnum("jenis_undangan", ["baru", "atur_ulang"]);

// Nama tabel dan kolom user, session, account, verification, twoFactor, dan rateLimit mengikuti Better Auth.
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: dibuat(),
  updatedAt: diubah(),
  twoFactorEnabled: boolean("two_factor_enabled").notNull().default(false),
  peran: peran("peran").notNull(),
  aktif: boolean("aktif").notNull().default(true),
});

const milikUser = () =>
  text("user_id")
    .notNull()
    .references(() => user.id);

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: waktu("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: dibuat(),
    updatedAt: diubah(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: milikUser(),
  },
  (t) => [index("session_user_id_idx").on(t.userId)],
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: milikUser(),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: waktu("access_token_expires_at"),
    refreshTokenExpiresAt: waktu("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: dibuat(),
    updatedAt: diubah(),
  },
  (t) => [index("account_user_id_idx").on(t.userId)],
);

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: waktu("expires_at").notNull(),
    createdAt: dibuat(),
    updatedAt: diubah(),
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)],
);

export const twoFactor = pgTable(
  "two_factor",
  {
    id: text("id").primaryKey(),
    secret: text("secret").notNull(),
    backupCodes: text("backup_codes").notNull(),
    userId: milikUser(),
    verified: boolean("verified").default(true),
    failedVerificationCount: integer("failed_verification_count").default(0),
    lockedUntil: waktu("locked_until"),
  },
  (t) => [index("two_factor_user_id_idx").on(t.userId)],
);

export const rateLimit = pgTable("rate_limit", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
});

export const undangan = pgTable(
  "undangan",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    akunId: text("akun_id")
      .notNull()
      .references(() => user.id),
    jenis: jenisUndangan("jenis").notNull(),
    hashToken: text("hash_token").notNull().unique(),
    kedaluwarsa: waktu("kedaluwarsa").notNull(),
    dipakaiPada: waktu("dipakai_pada"),
    dibuatPada: waktu("dibuat_pada").notNull().defaultNow(),
  },
  (t) => [index("undangan_akun_id_idx").on(t.akunId)],
);

// namaPelaku disalin supaya riwayat tetap terbaca bila nama akun berubah. pelakuId kosong berarti sistem.
export const logAudit = pgTable(
  "log_audit",
  {
    id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    pelakuId: text("pelaku_id").references(() => user.id),
    namaPelaku: text("nama_pelaku").notNull(),
    aksi: text("aksi").notNull(),
    objek: text("objek").notNull(),
    rincian: jsonb("rincian").$type<Record<string, string>>().notNull().default({}),
    waktu: waktu("waktu").notNull().defaultNow(),
  },
  (t) => [index("log_audit_waktu_idx").on(t.waktu.desc(), t.id.desc())],
);
