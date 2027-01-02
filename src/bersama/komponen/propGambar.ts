import { getImageProps, type ImageProps } from "next/image";

// Pengoptimal gambar Next tanpa komponen <Image>: komponen itu menulis atribut style di HTML,
// yang diblokir CSP kita (style-src tanpa unsafe-inline).
export function propGambar(opsi: ImageProps) {
  return { ...getImageProps(opsi).props, style: undefined };
}
