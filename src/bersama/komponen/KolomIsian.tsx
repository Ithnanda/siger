import { useId, type InputHTMLAttributes } from "react";

type Prop = Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "className"> & {
  label: string;
  keterangan?: string;
  galat?: string | null;
};

export const KELAS_ISIAN =
  "min-h-12 w-full rounded-pilihan border-2 border-teks-2 bg-latar px-[14px] py-2 text-teks aria-invalid:border-3 aria-invalid:border-bahaya-teks";

export function KolomIsian({ label, keterangan, galat, ...input }: Prop) {
  const id = useId();
  const penjelas = [keterangan && `${id}-keterangan`, galat && `${id}-galat`].filter(Boolean).join(" ");
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {keterangan && (
        <p id={`${id}-keterangan`} className="text-kecil text-teks-2">
          {keterangan}
        </p>
      )}
      {galat && (
        <p id={`${id}-galat`} role="alert" className="font-semibold text-bahaya-teks">
          {galat}
        </p>
      )}
      <input
        {...input}
        id={id}
        aria-invalid={galat ? true : undefined}
        aria-describedby={penjelas || undefined}
        className={KELAS_ISIAN}
      />
    </div>
  );
}
