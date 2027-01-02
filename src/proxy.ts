import { NextResponse, type NextRequest } from "next/server";
import { buatCsp, HEADER_KEAMANAN } from "@/bersama/keamanan/csp";

export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = buatCsp(nonce, process.env.NODE_ENV === "development");

  const headerPermintaan = new Headers(request.headers);
  headerPermintaan.set("x-nonce", nonce);
  headerPermintaan.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: headerPermintaan } });
  response.headers.set("Content-Security-Policy", csp);
  for (const [nama, nilai] of Object.entries(HEADER_KEAMANAN)) {
    response.headers.set(nama, nilai);
  }
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|favicon.ico).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
