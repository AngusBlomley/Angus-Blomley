import {
  FaCamera,
  FaClipboardList,
  FaExclamationTriangle,
  FaRegClock,
  FaSignature,
  FaTasks,
} from "react-icons/fa";

const features = [
  { icon: FaClipboardList, label: "Job details" },
  { icon: FaTasks, label: "Task checklists" },
  { icon: FaExclamationTriangle, label: "Risk assessments" },
  { icon: FaRegClock, label: "Timesheets" },
  { icon: FaCamera, label: "Photos and files" },
  { icon: FaSignature, label: "Customer sign-off" },
];

/**
 * What the field engineering app covers, as icons. The app's own screens
 * belong to a client and are not shown. Sized to match the screenshots in
 * the other experience cards.
 */
export function FieldAppPanel() {
  return (
    <div className="w-full aspect-[16/9.5] rounded-lg shadow-xl bg-gray-100 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center justify-center p-6 sm:p-10">
      <ul className="grid grid-cols-3 gap-x-4 gap-y-6 sm:gap-y-10 w-full max-w-xl list-none">
        {features.map(({ icon: Icon, label }) => (
          <li key={label} className="flex flex-col items-center gap-3 text-center">
            <span className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-white dark:bg-white/10 shadow-sm text-xl sm:text-2xl">
              <Icon aria-hidden="true" />
            </span>
            <span className="text-xs sm:text-sm opacity-80">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
