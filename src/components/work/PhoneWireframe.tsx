// An abstract wireframe of a mobile app screen. Deliberately generic:
// it stands in for client work whose real screens can't be shown.
export function PhoneWireframe() {
  const bar = "rounded-full bg-black/15 dark:bg-white/15";
  return (
    <div
      className="mx-auto w-56 sm:w-60 rounded-[2.2rem] border-[6px] border-gray-800 dark:border-gray-600 bg-gray-100 dark:bg-[#161616] shadow-xl p-4 pt-3"
      role="img"
      aria-label="Illustration of a mobile app screen with a site visit checklist"
    >
      <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-gray-800 dark:bg-gray-600" />
      <div className="flex items-center justify-between mb-4">
        <div className={`h-3 w-24 ${bar}`} />
        <div className="h-6 w-6 rounded-full bg-black/15 dark:bg-white/15" />
      </div>
      <div className="h-24 rounded-xl bg-black/10 dark:bg-white/10 mb-4 relative overflow-hidden">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-emerald-500/80 ring-4 ring-emerald-500/20" />
      </div>
      <ul className="space-y-3 mb-5 list-none">
        {[true, true, false, false].map((done, i) => (
          <li key={i} className="flex items-center gap-3">
            <span
              className={`h-4 w-4 shrink-0 rounded ${
                done
                  ? "bg-emerald-500/80"
                  : "border-2 border-black/20 dark:border-white/20"
              }`}
            />
            <span className={`h-2.5 ${bar}`} style={{ width: `${[70, 55, 80, 45][i]}%` }} />
          </li>
        ))}
      </ul>
      <div className="h-9 rounded-lg bg-gray-800 dark:bg-white/80" />
    </div>
  );
}
