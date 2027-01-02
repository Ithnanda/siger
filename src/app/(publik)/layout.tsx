import { KerangkaPublik } from "@/bersama/tata-letak/KerangkaPublik";

export default function LayoutPublik({ children }: LayoutProps<"/">) {
  return <KerangkaPublik>{children}</KerangkaPublik>;
}
