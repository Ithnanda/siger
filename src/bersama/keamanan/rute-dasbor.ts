const AWALAN_DASBOR = ["/admin", "/api/auth"];

export function ruteDasbor(pathname: string): boolean {
  return AWALAN_DASBOR.some((awalan) => pathname === awalan || pathname.startsWith(`${awalan}/`));
}
