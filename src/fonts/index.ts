import localFont from "next/font/local";

export const fontJudul = localFont({
  src: "./fraunces-700.woff2",
  weight: "700",
  display: "swap",
  variable: "--font-fraunces",
});

export const fontIsi = localFont({
  src: [
    { path: "./atkinson-400.woff2", weight: "400" },
    { path: "./atkinson-600.woff2", weight: "600" },
  ],
  display: "swap",
  variable: "--font-atkinson",
});
