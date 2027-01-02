import type { ReactNode } from "react";
import { KakiHalaman } from "./KakiHalaman";
import { KepalaHalaman } from "./KepalaHalaman";

// Padding bawah setinggi nav bawah supaya isi terakhir tidak tertutup di HP (tanpa nav bawah di layar pendek).
export function KerangkaPublik({ children }: { children: ReactNode }) {
  return (
    <div className="pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0 layar-pendek:pb-0">
      <KepalaHalaman />
      {children}
      <KakiHalaman />
    </div>
  );
}
