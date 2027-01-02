import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dasbor SIGER",
  robots: { index: false, follow: false },
};

export default function LayoutAdmin({ children }: LayoutProps<"/admin">) {
  return children;
}
