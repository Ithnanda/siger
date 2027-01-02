export type Pintu = "publik" | "dasbor";

// Nilai kosong atau salah ketik dianggap publik, supaya salah pengaturan tidak pernah membuka dasbor.
export function bacaPintu(nilai: string | undefined): Pintu {
  return nilai === "dasbor" ? "dasbor" : "publik";
}

const AWALAN_DASBOR = ["/admin", "/api/auth"];

export function ruteDasbor(pathname: string): boolean {
  return AWALAN_DASBOR.some((awalan) => pathname === awalan || pathname.startsWith(`${awalan}/`));
}
