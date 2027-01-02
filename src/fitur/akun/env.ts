import "server-only";
import { z } from "zod";

const skemaEnv = z.object({
  SIGER_AUTH_RAHASIA: z.string().min(32),
  SIGER_ALAMAT_DASBOR: z.url().refine((alamat) => {
    const { protocol, hostname } = new URL(alamat);
    return protocol === "https:" || (protocol === "http:" && hostname === "localhost");
  }),
});

export function bacaEnvAuth(): { rahasia: string; alamat: string } {
  const hasil = skemaEnv.safeParse(process.env);
  if (!hasil.success) {
    const nama = [...new Set(hasil.error.issues.map((masalah) => String(masalah.path[0])))];
    throw new Error(`Variabel kosong atau tidak sah: ${nama.join(", ")}.`);
  }
  return { rahasia: hasil.data.SIGER_AUTH_RAHASIA, alamat: hasil.data.SIGER_ALAMAT_DASBOR };
}
