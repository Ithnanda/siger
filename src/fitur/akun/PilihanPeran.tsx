import { teksDasbor } from "@/bersama/teks/dasbor";
import { PERAN, type Peran } from "./peran";

const teks = teksDasbor.akun;

export function PilihanPeran({ awal }: { awal: Peran }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1 font-semibold">{teks.peran}</legend>
      {PERAN.map((peran) => (
        <label key={peran} className="flex min-h-12 items-start gap-3 py-2">
          <input
            type="radio"
            name="peran"
            value={peran}
            defaultChecked={peran === awal}
            className="mt-[0.15em] size-6 shrink-0 accent-teks"
          />
          <span>
            {teksDasbor.peran[peran]}
            <span className="block text-kecil text-teks-2">{teks.keteranganPeran[peran]}</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
