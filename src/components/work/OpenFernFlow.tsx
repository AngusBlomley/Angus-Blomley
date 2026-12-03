import { FaDesktop, FaEnvelope, FaPlay, FaSearch } from "react-icons/fa";
import { FlowLabel, FlowNode, FlowPanel, Packet, Wire } from "./flow";

const LOOP = 8;
const VISIT = "M 118 190 L 212 190";
const TO_WORK = "M 288 176 L 350 176 L 350 110 L 398 110";
const TO_FORM = "M 288 204 L 350 204 L 350 280 L 398 280";

/** How the Open Fern Studio site turns a search into an enquiry. */
export function OpenFernFlow() {
  return (
    <FlowPanel label="Diagram: visitors arrive from search at the agency website, watch the portfolio videos, and send an enquiry through the contact form.">
      <Wire d={VISIT} />
      <Wire d={TO_WORK} />
      <Wire d={TO_FORM} />
      <FlowLabel x={165} y={178}>visitors</FlowLabel>

      <FlowNode x={80} y={190} icon={FaSearch} label="Search" sub="SEO" />
      <FlowNode x={250} y={190} icon={FaDesktop} label="Agency website" sub="Next.js on Vercel" accent />
      <FlowNode x={430} y={110} r={30} icon={FaPlay} label="Portfolio" sub="video previews" side="right" />
      <FlowNode x={430} y={280} r={30} icon={FaEnvelope} label="Contact form" sub="enquiry to the agency" side="right" />

      {[0, 0.7].map((start) => (
        <Packet key={start} loop={LOOP} path={VISIT} from={start} to={start + 1.5} />
      ))}
      <Packet loop={LOOP} path={TO_WORK} from={2.6} to={4.4} />
      <Packet loop={LOOP} path={TO_FORM} from={5} to={6.8} />
    </FlowPanel>
  );
}
