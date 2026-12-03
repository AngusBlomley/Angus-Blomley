import { FaCloud, FaDatabase, FaGlobe } from "react-icons/fa";
import { LuBookOpen } from "react-icons/lu";
import { FlowLabel, FlowNode, FlowPanel, Packet, Wire } from "./flow";

const LOOP = 9;
const READ = "M 128 176 L 252 176";
const SWAP = "M 252 204 L 128 204";
const TO_BANK = "M 328 190 L 400 190 L 400 110 L 448 110";
const TO_CLOUD = "M 480 142 L 480 248";

/** How Vocabo turns browsing into vocabulary practice. */
export function VocaboFlow() {
  return (
    <FlowPanel label="Diagram: the Vocabo extension reads the text of a web page and swaps words for their translations. Saved words live in a word bank on the device and sync through a backend to other browsers.">
      <Wire d={READ} />
      <Wire d={SWAP} />
      <Wire d={TO_BANK} />
      <Wire d={TO_CLOUD} />

      <FlowLabel x={190} y={164}>page text</FlowLabel>
      <FlowLabel x={190} y={224}>translations</FlowLabel>

      <FlowNode x={90} y={190} icon={FaGlobe} label="Any web page" />
      <FlowNode x={290} y={190} icon={LuBookOpen} label="Vocabo" sub="extension" accent />
      <FlowNode x={480} y={110} r={30} icon={FaDatabase} label="Word bank" sub="on the device" side="right" />
      <FlowNode x={480} y={280} r={30} icon={FaCloud} label="Sync" sub="other browsers" side="right" />

      <Packet loop={LOOP} path={READ} from={0} to={1.6} />
      {[2, 2.5, 3].map((start) => (
        <Packet key={start} loop={LOOP} path={SWAP} from={start} to={start + 1.6} />
      ))}
      <Packet loop={LOOP} path={TO_BANK} from={5.2} to={6.8} />
      <Packet loop={LOOP} path={TO_CLOUD} from={7} to={8.4} />
    </FlowPanel>
  );
}
