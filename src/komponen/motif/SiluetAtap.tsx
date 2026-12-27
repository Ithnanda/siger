// Siluet atap bangunan museum dari logo. Warnanya mengikuti `text-permukaan` dari bagian gelap induknya.
export function SiluetAtap() {
  return (
    <div aria-hidden="true" className="text-permukaan">
      <svg
        viewBox="0 0 360 64"
        width="100%"
        height="64"
        preserveAspectRatio="none"
        className="block h-16 w-full lg:hidden"
      >
        <path d="M0 64 L92 64 L148 26 L160 26 L180 4 L200 26 L212 26 L268 64 L360 64 Z" fill="currentColor" />
      </svg>
      <svg
        viewBox="0 0 1440 96"
        width="100%"
        height="96"
        preserveAspectRatio="none"
        className="hidden h-24 w-full lg:block"
      >
        <path d="M0 96 L440 96 L630 38 L676 38 L720 4 L764 38 L810 38 L1000 96 L1440 96 Z" fill="currentColor" />
      </svg>
    </div>
  );
}
