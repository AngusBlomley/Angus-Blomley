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
const JOB = "M 118 150 C 160 60, 250 50, 296 112";
const RETURN = "M 296 268 C 250 330, 160 320, 118 230";

const captured = [
  { label: "Tasks", icon: FaTasks },
  { label: "Risks", icon: FaExclamationTriangle },
  { label: "Timesheets", icon: FaRegClock },
  { label: "Photos", icon: FaCamera },
  { label: "Sign-off", icon: FaSignature },
].map((item, i) => {
  const y = 54 + i * 68;
  const tabletY = 150 + i * 20;
  return { ...item, y, path: `M 474 ${y} C 430 ${y}, 420 ${tabletY}, 376 ${tabletY}` };
});

/**
 * How data moves through the field engineering app: the office sends a job
 * to the engineer's tablet, the visit is recorded on it, and the finished
 * visit goes back. The app's own screens belong to a client and are not shown.
 */
export function FieldAppPanel() {
  return (
    <FlowPanel label="Diagram: the office sends job details to the engineer's tablet; tasks, risks, timesheets, photos and sign-off are recorded on it; the completed visit goes back to the office.">
      <Wire d={JOB} />
      <Wire d={RETURN} />
      {captured.map((item) => (
        <Wire key={item.label} d={item.path} />
      ))}

      <FlowLabel x={200} y={52}>Job details</FlowLabel>
      <FlowLabel x={200} y={346}>Completed visit</FlowLabel>
      <FlowNode x={90} y={190} icon={FaBuilding} label="Office" />

      <g fill="currentColor" textAnchor="middle">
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

      {captured.map((item) => (
        <FlowNode key={item.label} x={496} y={item.y} r={20} icon={item.icon} label={item.label} side="right" />
      ))}

      <Packet loop={LOOP} path={JOB} from={0} to={2} />
      {captured.map((item, i) => (
        <Packet key={item.label} loop={LOOP} path={item.path} from={2.2 + i * 0.7} to={3.6 + i * 0.7} />
      ))}
      <Packet loop={LOOP} path={RETURN} from={6.8} to={8.8} />
    </FlowPanel>
  );
}
