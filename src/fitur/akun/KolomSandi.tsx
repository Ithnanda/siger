"use client";

import { useState } from "react";
import { KolomIsian } from "@/bersama/komponen/KolomIsian";
import { teksDasbor } from "@/bersama/teks/dasbor";

type Prop = {
  label: string;
  keterangan?: string;
  galat?: string | null;
  autoComplete: "current-password" | "new-password";
};

export function KolomSandi(prop: Prop) {
  const [terlihat, setTerlihat] = useState(false);
  return (
    <div className="flex flex-col gap-1">
      <KolomIsian {...prop} name="sandi" type={terlihat ? "text" : "password"} required maxLength={128} />
      <label className="flex min-h-11 items-center gap-3">
        <input
          type="checkbox"
          checked={terlihat}
          onChange={(e) => setTerlihat(e.target.checked)}
          className="size-6 accent-teks"
        />
        {teksDasbor.lihatSandi}
      </label>
    </div>
  );
}
