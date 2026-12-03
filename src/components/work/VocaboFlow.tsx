import { FaCloud, FaDatabase, FaGlobe } from "react-icons/fa";
import { LuBookOpen } from "react-icons/lu";
import { FlowLabel, FlowNode, FlowPanel, Packet, Wire } from "./flow";

const LOOP = 9;
const READ = "M 118 150 C 150 70, 240 70, 272 150";
const SWAP = "M 272 212 C 240 300, 150 300, 118 212";
const TO_BANK = "M 340 172 C 390 160, 410 120, 446 108";
const TO_CLOUD = "M 480 142 L 480 246";

/** How Vocabo turns browsing into vocabulary practice. */
export function VocaboFlow() {
  return (
    <FlowPanel label="Diagram: the Vocabo extension reads the text of a web page and swaps words for their translations. Saved words live in a word bank on the device and sync through a backend to other browsers.">
      <Wire d={READ} />
      <Wire d={SWAP} />
      <Wire d={TO_BANK} />
      <Wire d={TO_CLOUD} />

      <FlowLabel x={195} y={72}>page text</FlowLabel>
      <FlowLabel x={195} y={318}>words swapped for translations</FlowLabel>

      <FlowNode x={90} y={180} icon={FaGlobe} label="Any web page" />
      <FlowNode x={300} y={180} icon={LuBookOpen} label="Vocabo" sub="extension" accent />
      <FlowNode x={480} y={108} r={32} icon={FaDatabase} label="Word bank" sub="on the device" side="right" />
      <FlowNode x={480} y={280} r={32} icon={FaCloud} label="Sync" sub="other browsers" side="right" />

      <Packet loop={LOOP} path={READ} from={0} to={1.8} />
      {[2, 2.5, 3].map((start) => (
        <Packet key={start} loop={LOOP} path={SWAP} from={start} to={start + 1.8} />
      ))}
      <Packet loop={LOOP} path={TO_BANK} from={5.2} to={6.6} />
      <Packet loop={LOOP} path={TO_CLOUD} from={6.8} to={8.2} />
    </FlowPanel>
  );
}
