import { FaPlay, FaRegClock, FaServer } from "react-icons/fa";
import { LuAudioLines } from "react-icons/lu";
import { FlowLabel, FlowNode, FlowPanel, Packet, Wire } from "./flow";

const LOOP = 6;
const AUDIO = "M 128 170 L 212 170";
const RESULT = "M 288 170 L 372 170";
const NOWHERE = "M 448 170 L 526 170";

/** How Serval counts listening time without anything leaving the browser. */
export function ServalFlow() {
  return (
    <FlowPanel band={[104, 232]} label="Diagram: inside your browser, a video's audio goes to a small 22 megabyte speech model that names the language, and the hours are counted. Nothing is sent to a server.">
      <Wire d={AUDIO} />
      <Wire d={RESULT} />
      <Wire d={NOWHERE} faint />

      <FlowLabel x={170} y={158}>audio</FlowLabel>
      <FlowLabel x={330} y={158}>language</FlowLabel>

      <FlowNode x={90} y={170} icon={FaPlay} label="Video" sub="YouTube, Netflix…" />
      <FlowNode x={250} y={170} icon={LuAudioLines} label="Small speech model" sub="22 MB · on device" accent />
      <FlowNode x={410} y={170} icon={FaRegClock} label="Hours counted" sub="105 languages" />
      <FlowNode x={560} y={170} r={30} icon={FaServer} label="No server" sub="no account" muted />

      {/* The cross on the line that would lead out of the browser. */}
      <g stroke="currentColor" strokeWidth="2" strokeOpacity="0.7">
        <path d="M 480 162 L 496 178" />
        <path d="M 496 162 L 480 178" />
      </g>

      {/* A bracket under the three steps that stay on the device. */}
      <path
        d="M 54 276 L 54 288 L 446 288 L 446 276"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />
      <FlowLabel x={250} y={312}>Inside your browser</FlowLabel>

      {[0, 0.6, 1.2].map((start) => (
        <Packet key={start} loop={LOOP} path={AUDIO} from={start} to={start + 1.4} />
      ))}
      <Packet loop={LOOP} path={RESULT} from={3} to={4.6} />
    </FlowPanel>
  );
}
