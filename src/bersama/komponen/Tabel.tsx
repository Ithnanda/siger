import type { ReactNode } from "react";

type PropTabel = { label: string; kolom: readonly string[]; children: ReactNode };

// Di layar sempit tiap baris menjadi kartu. Peran ARIA ditulis ulang karena display:block menghapus arti tabelnya.
export function Tabel({ label, kolom, children }: PropTabel) {
  return (
    <table role="table" aria-label={label} className="block w-full border-collapse text-left dua-kolom:table">
      <thead role="rowgroup" className="sr-only dua-kolom:not-sr-only dua-kolom:table-header-group">
        <tr role="row">
          {kolom.map((judul) => (
            <th key={judul} role="columnheader" scope="col" className="py-2 pr-4 font-normal text-teks-2">
              {judul}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block dua-kolom:table-row-group">
        {children}
      </tbody>
    </table>
  );
}

export function BarisTabel({ children }: { children: ReactNode }) {
  return (
    <tr role="row" className="block border-t border-garis py-3 last:border-b dua-kolom:table-row">
      {children}
    </tr>
  );
}

export function SelTabel({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <td role="cell" className={`block py-1 pr-4 wrap-anywhere dua-kolom:table-cell dua-kolom:py-3 ${className}`}>
      {children}
    </td>
  );
}
