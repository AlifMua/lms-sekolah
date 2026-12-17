/**
 * Skeleton loading seragam untuk transisi halaman antar menu
 * di portal Admin, Guru, Siswa, dan Kepala Sekolah.
 */
export function PageLoading() {
  return (
    <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Memuat halaman">
      {/* Header skeleton */}
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-6 w-48 rounded-lg bg-neutral-200" />
          <div className="h-4 w-72 rounded-md bg-neutral-100" />
        </div>
        <div className="h-10 w-32 rounded-lg bg-neutral-200" />
      </div>

      {/* Stat cards skeleton */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-neutral-200 bg-white p-5 space-y-3"
          >
            <div className="h-4 w-24 rounded bg-neutral-100" />
            <div className="h-7 w-16 rounded bg-neutral-200" />
          </div>
        ))}
      </div>

      {/* Main content / table skeleton */}
      <div className="rounded-xl border border-neutral-200 bg-white p-5 space-y-4">
        <div className="h-5 w-40 rounded bg-neutral-200" />
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((row) => (
            <div key={row} className="flex items-center gap-4">
              <div className="h-4 flex-1 rounded bg-neutral-100" />
              <div className="h-4 w-28 rounded bg-neutral-100" />
              <div className="h-4 w-20 rounded bg-neutral-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
