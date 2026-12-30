// Garis Berlian dari bawah tagline logo: penutup cerita dan kaki halaman.
export function GarisBerlian({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 ${className}`}>
      <span className="h-px flex-1 bg-ornamen" />
      <span className="size-2 rotate-45 bg-ornamen" />
      <span className="h-px flex-1 bg-ornamen" />
    </div>
  );
}
