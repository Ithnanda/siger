import { teksDasbor } from "@/bersama/teks/dasbor";

type Jawaban = { ok: boolean; status: number; kode?: string; perluKode: boolean };

const GAGAL_KIRIM: Jawaban = { ok: false, status: 0, perluKode: false };

export async function kirimAuth(jalur: string, isi: object): Promise<Jawaban> {
  try {
    const jawaban = await fetch(`/api/auth${jalur}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(isi),
    });
    const data: { code?: string; twoFactorRedirect?: boolean } | null = await jawaban.json().catch(() => null);
    return {
      ok: jawaban.ok,
      status: jawaban.status,
      kode: data?.code,
      perluKode: data?.twoFactorRedirect === true,
    };
  } catch {
    return GAGAL_KIRIM;
  }
}

// Hanya gangguan dan batas percobaan yang dibedakan; selebihnya memakai pesan `salah` yang sama.
export function pesanGagal(jawaban: Jawaban, salah: string): string {
  if (jawaban.status === 429) return teksDasbor.terlaluSering;
  if (jawaban.status === 0 || jawaban.status >= 500) return teksDasbor.galatUmum;
  return salah;
}
