import localFont from "next/font/local";

export const fontJudul = localFont({
  src: "./instrument-serif-400.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-instrument",
});

export const fontIsi = localFont({
  src: [
    { path: "./atkinson-400.woff2", weight: "400" },
    { path: "./atkinson-600.woff2", weight: "600" },
  ],
  display: "swap",
  variable: "--font-atkinson",
});
