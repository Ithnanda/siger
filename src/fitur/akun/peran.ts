export const PERAN = ["staf", "kurator", "admin"] as const;
export type Peran = (typeof PERAN)[number];

export function bacaPeran(nilai: unknown): Peran | null {
  return PERAN.find((peran) => peran === nilai) ?? null;
}
