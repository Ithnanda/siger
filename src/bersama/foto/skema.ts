import { z } from "zod";

// Foto resmi: versi tampilan yang sudah diperkecil dan diberi watermark. File master tidak pernah masuk public/.
export const skemaFoto = z.object({
  src: z.string().regex(/^\/foto\/[a-z0-9-]+(\/[a-z0-9-]+)*\.(jpg|webp)$/),
  width: z.int().positive(),
  height: z.int().positive(),
  alt: z.string().trim().min(1),
  kredit: z.string().trim().min(1),
});

export type DataFoto = z.infer<typeof skemaFoto>;
