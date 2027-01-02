import { bacaPintu } from "@/bersama/keamanan/pintu";
import { ambilAuth } from "@/fitur/akun/auth";
import { jalurDiizinkan } from "@/fitur/akun/jalur-auth";

async function tangani(permintaan: Request, { params }: RouteContext<"/api/auth/[...jalur]">): Promise<Response> {
  const { jalur } = await params;
  const terbuka = jalurDiizinkan(permintaan.method, `/${jalur.join("/")}`);
  if (!terbuka || bacaPintu(process.env.SIGER_PINTU) !== "dasbor") return new Response(null, { status: 404 });
  return ambilAuth().handler(permintaan);
}

export { tangani as GET, tangani as POST };
