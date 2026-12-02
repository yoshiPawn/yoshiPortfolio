/** Shell shown while a work record is being resolved. */
export function DetailFallback() {
  return (
    <div className="surface-holo min-h-[80dvh]" role="status" aria-live="polite">
      <div className="mx-auto max-w-7xl px-5 pt-10 md:px-10">
        <div className="border-b border-cyan/20 pb-4">
          <p className="text-label text-holo-dim">LOADING RECORD …</p>
        </div>
        <div className="mt-14 h-10 w-2/3 max-w-xl animate-pulse bg-holo-panel" />
        <div className="mt-10 grid gap-5 lg:grid-cols-[15rem_minmax(0,1fr)_15rem]">
          <div className="hidden h-64 border border-cyan/15 bg-holo-panel/40 lg:block" />
          <div className="aspect-[16/10] border border-cyan/15 bg-holo-panel/40" />
          <div className="hidden h-64 border border-cyan/15 bg-holo-panel/40 lg:block" />
        </div>
      </div>
    </div>
  );
}
