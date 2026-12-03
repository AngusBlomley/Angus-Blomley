import {
  FaBuilding,
  FaCamera,
  FaExclamationTriangle,
  FaRegClock,
  FaSignature,
  FaTasks,
} from "react-icons/fa";
import { FlowLabel, FlowNode, FlowPanel, Packet, Wire } from "./flow";

const LOOP = 9;
const JOB = "M 90 152 L 90 76 L 304 76 L 304 110";
const RETURN = "M 304 270 L 304 316 L 90 316 L 90 228";

const captured = [
  { label: "Tasks", icon: FaTasks },
  { label: "Risks", icon: FaExclamationTriangle },
  { label: "Timesheets", icon: FaRegClock },
  { label: "Photos", icon: FaCamera },
  { label: "Sign-off", icon: FaSignature },
].map((item, i) => {
  const y = 54 + i * 68;
  const tabletY = 150 + i * 20;
  // Each line turns in its own lane, so none of them cross.
  const lane = 444 - Math.abs(i - 2) * 12;
  return {
    ...item,
    y,
    path: `M 476 ${y} L ${lane} ${y} L ${lane} ${tabletY} L 378 ${tabletY}`,
  };
});

/**
 * How data moves through the field engineering app: the office sends a job
 * to the engineer's tablet, the visit is recorded on it, and the finished
 * visit goes back. The app's own screens belong to a client and are not shown.
 */
export function FieldAppPanel() {
  return (
    <FlowPanel
      boxed
      label="Diagram: the office sends job details to the engineer's tablet; tasks, risks, timesheets, photos and sign-off are recorded on it; the completed visit goes back to the office."
    >
      <Wire d={JOB} />
      <Wire d={RETURN} />
      {captured.map((item) => (
        <Wire key={item.label} d={item.path} />
      ))}

      <FlowLabel x={197} y={66}>Job details</FlowLabel>
      <FlowLabel x={197} y={336}>Completed visit</FlowLabel>
      <FlowNode x={90} y={190} icon={FaBuilding} label="Office" side="right" />

      <g fill="currentColor">
        <rect x="280" y="112" width="96" height="156" rx="8" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.5" />
        <g fillOpacity="0.35" rx="3">
          <rect x="296" y="134" width="64" height="7" />
          <rect x="296" y="156" width="44" height="7" />
          <rect x="296" y="178" width="56" height="7" />
          <rect x="296" y="200" width="38" height="7" />
        </g>
        <rect x="296" y="230" width="64" height="20" rx="4" className="fill-indigo-500 dark:fill-indigo-400" />
        <text x="316" y="292" fontSize="13" fontWeight="600">Tablet on site</text>
      </g>

      {captured.map((item) => (
        <FlowNode key={item.label} x={496} y={item.y} r={18} icon={item.icon} label={item.label} side="right" />
      ))}

      <Packet loop={LOOP} path={JOB} from={0} to={2} />
      {captured.map((item, i) => (
        <Packet key={item.label} loop={LOOP} path={item.path} from={2.2 + i * 0.7} to={3.6 + i * 0.7} />
      ))}
      <Packet loop={LOOP} path={RETURN} from={6.8} to={8.8} />
    </FlowPanel>
  );
}
