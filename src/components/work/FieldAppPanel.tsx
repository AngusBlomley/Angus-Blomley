import {
  FaBuilding,
  FaCamera,
  FaExclamationTriangle,
  FaRegClock,
  FaSignature,
  FaTasks,
} from "react-icons/fa";

// One full trip round the diagram, in seconds.
const LOOP = 9;

const JOB_PATH = "M 118 150 C 160 60, 250 50, 296 112";
const RETURN_PATH = "M 296 268 C 250 330, 160 320, 118 230";

const captured = [
  { label: "Tasks", icon: FaTasks },
  { label: "Risks", icon: FaExclamationTriangle },
  { label: "Timesheets", icon: FaRegClock },
  { label: "Photos", icon: FaCamera },
  { label: "Sign-off", icon: FaSignature },
].map((item, i) => {
  const y = 54 + i * 68;
  const tabletY = 150 + i * 20;
  return {
    ...item,
    y,
    path: `M 474 ${y} C 430 ${y}, 420 ${tabletY}, 376 ${tabletY}`,
  };
});

/**
 * A dot that travels along a path during one slice of the loop and is
 * hidden for the rest of it, so the legs of the journey play in turn.
 */
function Packet({ path, from, to }: { path: string; from: number; to: number }) {
  const a = from / LOOP;
  const b = to / LOOP;
  const fade = 0.02;
  return (
    <circle r="5" opacity="0" className="fill-indigo-500 dark:fill-indigo-400">
      <animateMotion
        dur={`${LOOP}s`}
        repeatCount="indefinite"
        path={path}
        calcMode="linear"
        keyPoints="0;0;1;1"
        keyTimes={`0;${a};${b};1`}
      />
      <animate
        attributeName="opacity"
        dur={`${LOOP}s`}
        repeatCount="indefinite"
        values="0;0;1;1;0;0"
        keyTimes={`0;${a};${a + fade};${b - fade};${b};1`}
      />
    </circle>
  );
}

/**
 * How data moves through the field engineering app, as a looping diagram:
 * the office sends a job to the engineer's tablet, the visit is recorded on
 * it, and the finished visit goes back. The app's own screens belong to a
 * client and are not shown. Sized to match the other experience images.
 */
export function FieldAppPanel() {
  return (
    <div className="w-full aspect-[16/9.5] rounded-lg shadow-xl bg-gray-100 dark:bg-white/5 border border-black/5 dark:border-white/10 overflow-hidden">
      <svg
        viewBox="0 0 640 380"
        className="w-full h-full text-theme-text-light dark:text-theme-text-dark"
        role="img"
        aria-label="Diagram: the office sends job details to the engineer's tablet; tasks, risks, timesheets, photos and sign-off are recorded on it; the completed visit goes back to the office."
      >
        <g fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="5 6">
          <path d={JOB_PATH} />
          <path d={RETURN_PATH} />
          {captured.map((item) => (
            <path key={item.label} d={item.path} />
          ))}
        </g>

        <g fill="currentColor" fontSize="15" textAnchor="middle">
          <text x="200" y="52" fillOpacity="0.7">Job details</text>
          <text x="200" y="346" fillOpacity="0.7">Completed visit</text>

          {/* Office */}
          <circle cx="90" cy="190" r="42" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
          <FaBuilding x="72" y="172" size={36} aria-hidden="true" />
          <text x="90" y="256" fontWeight="600">Office</text>

          {/* Tablet */}
          <rect x="280" y="112" width="96" height="156" rx="14" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.5" strokeWidth="2.5" />
          <g fillOpacity="0.35">
            <rect x="296" y="134" width="64" height="8" rx="4" />
            <rect x="296" y="156" width="44" height="8" rx="4" />
            <rect x="296" y="178" width="56" height="8" rx="4" />
            <rect x="296" y="200" width="38" height="8" rx="4" />
          </g>
          <rect x="296" y="230" width="64" height="20" rx="6" className="fill-indigo-500 dark:fill-indigo-400" />
          <text x="328" y="296" fontWeight="600">Tablet on site</text>
        </g>

        {/* What gets recorded on the tablet */}
        <g fill="currentColor" fontSize="15">
          {captured.map(({ label, icon: Icon, y }) => (
            <g key={label}>
              <circle cx="496" cy={y} r="20" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
              <Icon x="487" y={y - 9} size={18} aria-hidden="true" />
              <text x="526" y={y + 5} fillOpacity="0.85">{label}</text>
            </g>
          ))}
        </g>

        <g className="motion-reduce:hidden">
          <Packet path={JOB_PATH} from={0} to={2} />
          {captured.map((item, i) => (
            <Packet key={item.label} path={item.path} from={2.2 + i * 0.7} to={3.6 + i * 0.7} />
          ))}
          <Packet path={RETURN_PATH} from={6.8} to={8.8} />
        </g>
      </svg>
    </div>
  );
}
