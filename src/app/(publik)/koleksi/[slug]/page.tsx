import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IsiHalaman } from "@/bersama/tata-letak/IsiHalaman";
import { CeritaKoleksi } from "@/fitur/koleksi/CeritaKoleksi";
import { EtalaseKoleksi } from "@/fitur/koleksi/EtalaseKoleksi";
import { KoleksiLain } from "@/fitur/koleksi/KoleksiLain";
import { ambilKoleksi, ambilKoleksiLain } from "@/fitur/koleksi/sumber";

export async function generateMetadata({ params }: PageProps<"/koleksi/[slug]">): Promise<Metadata> {
  const koleksi = await ambilKoleksi((await params).slug);
  return koleksi ? { title: `${koleksi.nama}, SIGER` } : {};
}

export default async function HalamanArtefak({ params }: PageProps<"/koleksi/[slug]">) {
  const koleksi = await ambilKoleksi((await params).slug);
  if (!koleksi) notFound();

  return (
    <IsiHalaman>
      <EtalaseKoleksi koleksi={koleksi} />
      <CeritaKoleksi koleksi={koleksi} />
      <KoleksiLain koleksi={await ambilKoleksiLain(koleksi)} />
    </IsiHalaman>
  );
}
