// Tampil seketika saat pindah halaman di dashboard, sambil data dimuat.
export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Memuat" className="flex animate-pulse flex-col gap-6">
      <div className="h-10 w-64 rounded-2xl bg-ink/10" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-36 rounded-3xl bg-ink/[0.06]" />
        ))}
      </div>
    </div>
  );
}
