import { FaFilm, FaLandmark, FaMicrophone, FaRegCalendarAlt, FaVideo } from "react-icons/fa";
import { FlowLabel, FlowNode, FlowPanel, Packet, Wire } from "./flow";

const LOOP = 9;
const ITEMS = "M 112 100 L 180 100 L 180 176 L 232 176";
const VOICES = "M 112 280 L 180 280 L 180 204 L 232 204";
const DAILY = "M 308 176 L 370 176 L 370 110 L 418 110";
const FILM = "M 308 204 L 370 204 L 370 280 L 418 280";

/** How the Advent Delights videos were produced and released. */
export function BeFirstFlow() {
  return (
    <FlowPanel label="Diagram: heritage items and volunteer voice-overs go into editing, which produces 24 daily videos for social media and a final 24 minute film.">
      <Wire d={ITEMS} />
      <Wire d={VOICES} />
      <Wire d={DAILY} />
      <Wire d={FILM} />

      <FlowNode x={80} y={100} r={30} icon={FaLandmark} label="Heritage items" />
      <FlowNode x={80} y={280} r={30} icon={FaMicrophone} label="Voice-overs" sub="volunteers" />
      <FlowNode x={270} y={190} icon={FaFilm} label="Editing" sub="Premiere · After Effects" accent />
      <FlowNode x={450} y={110} r={30} icon={FaRegCalendarAlt} label="24 daily videos" sub="social media" side="right" />
      <FlowNode x={450} y={280} r={30} icon={FaVideo} label="Final film" sub="24 minutes" side="right" />

      <Packet loop={LOOP} path={ITEMS} from={0} to={1.8} />
      <Packet loop={LOOP} path={VOICES} from={0.5} to={2.3} />
      {[3, 3.5, 4].map((start) => (
        <Packet key={start} loop={LOOP} path={DAILY} from={start} to={start + 1.6} />
      ))}
      <Packet loop={LOOP} path={FILM} from={6.2} to={8} />
    </FlowPanel>
  );
}
