// Kelas tata letak bersama (dokumen 06 bagian 9): margin HP 16, tablet 32; di web isi maksimal 75rem
// di tengah (margin 120 px di layar 1440). Padding samping dalam px, bukan rem: di huruf 200% hanya teks
// yang membesar, jadi teks tetap punya ruang di layar 360 px (WCAG 1.4.4). Dipakai kepala, isi, pembuka, kaki.
export const WADAH = "w-full px-[16px] sm:px-[32px] lg:px-[max(32px,calc((100%-75rem)/2))]";

// Jarak antarbagian: HP 48, tablet 64, web 96.
export const JARAK_BAGIAN = "py-12 sm:py-16 lg:py-24";

// Untuk bagian yang menyusul bagian berlatar sama: jarak atasnya sudah diberi jarak bawah bagian sebelumnya.
export const JARAK_BAGIAN_BAWAH = "pb-12 sm:pb-16 lg:pb-24";

export const JUDUL_BAGIAN = "font-judul text-judul-2";
export const JUDUL_KARTU = "font-judul text-judul-3";
