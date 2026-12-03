import { FaDownload, FaMicrochip, FaRegCalendarAlt, FaRobot } from "react-icons/fa";
import { FlowLabel, FlowNode, FlowPanel, Packet, Wire } from "./flow";

const LOOP = 10;
const sources = [60, 104, 148, 192, 236].map((y, i) => ({
  y,
  path: `M 62 ${y} C 110 ${y}, 120 148, 158 148`,
  start: i * 0.45,
}));
const TO_MODELS = "M 242 148 L 318 148";
const TO_SITE = "M 402 148 L 478 148";
const WATCH = "M 200 252 C 200 285, 240 262, 274 279";
const REPAIR = "M 326 279 C 350 262, 372 280, 372 252";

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

      <g fill="currentColor" fillOpacity="0.55">
        {sources.map((s) => (
          <rect key={s.y} x="34" y={s.y - 11} width="28" height="22" rx="5" />
        ))}
      </g>
      <FlowLabel x={24} y={282} anchor="start">Hundreds of</FlowLabel>
      <FlowLabel x={24} y={302} anchor="start">local sources</FlowLabel>

      <FlowNode x={200} y={148} icon={FaDownload} label="Collection" sub="automated" />
      <FlowNode x={360} y={148} icon={FaMicrochip} label="Specialised models" sub="one per job" accent />
      <FlowNode x={520} y={148} icon={FaRegCalendarAlt} label="Events site" sub="oxfordcompass.org" />
      <FlowNode x={300} y={304} r={36} icon={FaRobot} label="AI agents" sub="monitor and repair" side="right" />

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
