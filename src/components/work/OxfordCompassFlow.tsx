import { FaDownload, FaMicrochip, FaRegCalendarAlt, FaRobot } from "react-icons/fa";
import { FlowLabel, FlowNode, FlowPanel, Packet, Wire } from "./flow";

const LOOP = 10;
const sources = [60, 104, 148, 192, 236].map((y, i) => ({
  y,
  path: `M 62 ${y} L 110 ${y} L 110 148 L 162 148`,
  start: i * 0.45,
}));
const TO_MODELS = "M 238 148 L 322 148";
const TO_SITE = "M 398 148 L 482 148";
const WATCH = "M 200 242 L 200 300 L 248 300";
const REPAIR = "M 312 300 L 360 300 L 360 244";

/** Oxford Compass's pipeline, at a high level. */
export function OxfordCompassFlow() {
  return (
    <FlowPanel label="Diagram: listings from hundreds of local sources are collected automatically, pass through specialised models, and are published on the events site, while agents monitor the pipeline and repair it.">
      {sources.map((s) => (
        <Wire key={s.y} d={s.path} />
      ))}
      <Wire d={TO_MODELS} />
      <Wire d={TO_SITE} />
      <Wire d={WATCH} />
      <Wire d={REPAIR} />

      <g fill="currentColor" fillOpacity="0.6">
        {sources.map((s) => (
          <rect key={s.y} x="36" y={s.y - 10} width="26" height="20" rx="4" />
        ))}
      </g>
      <FlowLabel x={36} y={282} anchor="start">Hundreds of</FlowLabel>
      <FlowLabel x={36} y={298} anchor="start">local sources</FlowLabel>

      <FlowNode x={200} y={148} icon={FaDownload} label="Collection" sub="automated" />
      <FlowNode x={360} y={148} icon={FaMicrochip} label="Specialised models" sub="one per job" accent />
      <FlowNode x={520} y={148} icon={FaRegCalendarAlt} label="Events site" sub="oxfordcompass.org" />
      <FlowNode x={280} y={300} r={30} icon={FaRobot} label="AI agents" sub="monitor and repair" />

      {sources.map((s) => (
        <Packet key={s.y} loop={LOOP} path={s.path} from={s.start} to={s.start + 1.5} />
      ))}
      <Packet loop={LOOP} path={TO_MODELS} from={3.4} to={4.6} />
      <Packet loop={LOOP} path={TO_SITE} from={4.8} to={6} />
      <Packet loop={LOOP} path={WATCH} from={6.4} to={7.9} />
      <Packet loop={LOOP} path={REPAIR} from={8.1} to={9.6} />
    </FlowPanel>
  );
}
