import { FaPlay, FaRegClock, FaServer } from "react-icons/fa";
import { LuAudioLines } from "react-icons/lu";
import { FlowLabel, FlowNode, FlowPanel, Packet, Wire } from "./flow";

const LOOP = 6;
const AUDIO = "M 132 190 L 208 190";
const RESULT = "M 292 190 L 368 190";
const NOWHERE = "M 452 190 L 518 190";

/** How Serval counts listening time without anything leaving the browser. */
export function ServalFlow() {
  return (
    <FlowPanel label="Diagram: inside your browser, a video's audio goes to a speech model that names the language, and the hours are counted. Nothing is sent to a server.">
      <rect
        x="20"
        y="52"
        width="456"
        height="290"
        rx="18"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="2"
      />
      <FlowLabel x={38} y={38} anchor="start">Inside your browser</FlowLabel>

      <Wire d={AUDIO} />
      <Wire d={RESULT} />
      <Wire d={NOWHERE} faint />

      <FlowLabel x={170} y={172}>audio</FlowLabel>
      <FlowLabel x={330} y={172}>language</FlowLabel>

      <FlowNode x={90} y={190} icon={FaPlay} label="Video" sub="YouTube, Netflix…" />
      <FlowNode x={250} y={190} icon={LuAudioLines} label="Speech model" sub="ONNX · WebAssembly" accent />
      <FlowNode x={410} y={190} icon={FaRegClock} label="Hours counted" sub="105 languages" />
      <FlowNode x={560} y={190} r={34} icon={FaServer} label="No server" sub="no account" muted />

      {/* The cross on the wire that leads out of the browser. */}
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.6">
        <path d="M 478 182 L 494 198" />
        <path d="M 494 182 L 478 198" />
      </g>

      {[0, 0.6, 1.2].map((start) => (
        <Packet key={start} loop={LOOP} path={AUDIO} from={start} to={start + 1.4} />
      ))}
      <Packet loop={LOOP} path={RESULT} from={3} to={4.6} />
    </FlowPanel>
  );
}
