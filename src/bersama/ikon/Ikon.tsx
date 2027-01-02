import { JALUR_IKON, type BentukIkon } from "./jalur";

export type NamaIkon = keyof typeof JALUR_IKON;

// Ikon selalu hiasan: label teks yang terlihat ada di sebelahnya.
export function Ikon({ nama, className = "size-6" }: { nama: NamaIkon; className?: string }) {
  const bentuk: readonly BentukIkon[] = JALUR_IKON[nama];
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {bentuk.map((b) =>
        b.jenis === "jalur" ? (
          <path key={b.d} d={b.d} strokeDasharray={b.putus} />
        ) : (
          <circle key={`${b.cx}-${b.cy}-${b.r}`} cx={b.cx} cy={b.cy} r={b.r} />
        ),
      )}
    </svg>
  );
}
