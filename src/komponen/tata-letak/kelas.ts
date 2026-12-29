// Kelas tata letak bersama: margin HP 20, tablet 32; di web isi maksimal 75rem di tengah.
// Padding samping dalam px, bukan rem: di huruf 200% hanya teks yang membesar, jadi teks tetap
// punya ruang di layar 360 px (WCAG 1.4.4). Dipakai kepala, isi, dan kaki.
export const WADAH = "w-full px-[20px] sm:px-[32px] lg:px-[max(32px,calc((100%-75rem)/2))]";

// Jarak antarbagian: HP 64, tablet 96, web 128. Hanya di atas, supaya tidak pernah dobel.
export const JARAK_BAGIAN = "pt-16 sm:pt-24 lg:pt-32";

// Dihapus bersama halaman museum lama.
export const JARAK_BAGIAN_BAWAH = "pb-12 sm:pb-16 lg:pb-24";

export const JUDUL_BAGIAN = "font-judul text-judul-2 text-balance";
export const JUDUL_KARTU = "font-isi font-semibold text-judul-3";
export const SAPAAN = "font-semibold text-aksen-teks";
