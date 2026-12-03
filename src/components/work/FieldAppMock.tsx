import { FaCheck, FaChevronLeft, FaRegClock, FaCamera } from "react-icons/fa";

const tasks = [
  { label: "Arrive and check in", done: true },
  { label: "Site photos uploaded", done: true },
  { label: "Measurements recorded", done: true },
  { label: "Risk assessment", done: false },
  { label: "Customer sign-off", done: false },
];

/**
 * A stand-in for the field engineering app. The real screens belong to a
 * client and are not shown: this is a mock-up with made-up data and its own
 * look, drawn to show the kind of app it was.
 */
export function FieldAppMock() {
  return (
    <div
      role="img"
      aria-label="Mock-up of a site visit screen in a field engineering mobile app"
      className="mx-auto w-64 rounded-[2.2rem] border-[7px] border-gray-800 dark:border-gray-600 bg-white text-slate-800 shadow-xl overflow-hidden select-none"
    >
      <div className="bg-slate-800 text-white px-4 pt-5 pb-4">
        <div className="flex items-center gap-2 text-[11px] opacity-70">
          <FaChevronLeft aria-hidden="true" />
          Today&apos;s visits
        </div>
        <div className="mt-2 text-base font-semibold">Site visit 3 of 5</div>
        <div className="mt-3 h-1.5 rounded-full bg-white/20">
          <div className="h-full w-3/5 rounded-full bg-emerald-400" />
        </div>
      </div>

      <ul className="px-4 py-3 space-y-2.5 list-none">
        {tasks.map((task) => (
          <li key={task.label} className="flex items-center gap-2.5 text-[13px]">
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded text-[9px] text-white ${
                task.done ? "bg-emerald-500" : "border-2 border-slate-300"
              }`}
            >
              {task.done && <FaCheck aria-hidden="true" />}
            </span>
            <span className={task.done ? "text-slate-400 line-through" : ""}>
              {task.label}
            </span>
          </li>
        ))}
      </ul>

      <div className="mx-4 grid grid-cols-2 gap-2 text-[11px]">
        <div className="rounded-lg bg-slate-100 p-2.5">
          <FaRegClock className="mb-1 text-slate-500" aria-hidden="true" />
          <div className="text-slate-500">Time on site</div>
          <div className="text-sm font-semibold">1h 20m</div>
        </div>
        <div className="rounded-lg bg-slate-100 p-2.5">
          <FaCamera className="mb-1 text-slate-500" aria-hidden="true" />
          <div className="text-slate-500">Photos</div>
          <div className="text-sm font-semibold">12 synced</div>
        </div>
      </div>

      <div className="m-4 rounded-lg bg-slate-800 py-2.5 text-center text-[13px] font-medium text-white">
        Continue visit
      </div>
    </div>
  );
}
