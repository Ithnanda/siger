import type { ReactNode } from "react";
import { SiluetAtap } from "@/komponen/motif/SiluetAtap";
import { WADAH } from "@/komponen/tata-letak/kelas";

// Pembuka gelap dengan siluet atap museum dari logo. `samping` hanya tampil mulai 1024 px.
export function PembukaBeratap({
  idJudul,
  samping,
  lebarSamping,
  children,
}: {
  idJudul: string;
  samping: ReactNode;
  lebarSamping: "30rem" | "35rem";
  children: ReactNode;
}) {
  const kolom = lebarSamping === "30rem" ? "lg:grid-cols-[minmax(0,1fr)_30rem]" : "lg:grid-cols-[minmax(0,1fr)_35rem]";
  return (
    <section data-permukaan="gelap" aria-labelledby={idJudul}>
      <SiluetAtap />
      <div className={`${WADAH} bg-permukaan pt-2 pb-10 text-teks lg:pt-4 lg:pb-20`}>
        <div className={`lg:grid ${kolom} lg:items-center lg:gap-16`}>
          <div className="flex flex-col gap-4">{children}</div>
          <div className="hidden lg:block">{samping}</div>
        </div>
      </div>
    </section>
  );
}
