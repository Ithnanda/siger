import { ViewTransition, type ReactNode } from "react";

// <main> dengan transisi antarhalaman. Dipasang di tiap page, bukan di layout: layout tidak pernah
// diganti saat pindah halaman, jadi enter dan exit tidak akan berjalan di sana.
export function IsiHalaman({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <ViewTransition enter="halaman-masuk" exit="halaman-keluar" default="none">
      <main id="isi" className={className}>
        {children}
      </main>
    </ViewTransition>
  );
}
