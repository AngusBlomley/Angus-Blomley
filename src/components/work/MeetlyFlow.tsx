import { FaCompass, FaMapMarkedAlt, FaMapMarkerAlt, FaTrain } from "react-icons/fa";
import { FlowLabel, FlowNode, FlowPanel, Packet, Wire } from "./flow";

const LOOP = 9;
const FROM_A = "M 112 100 L 180 100 L 180 176 L 232 176";
const FROM_B = "M 112 280 L 180 280 L 180 204 L 232 204";
const LOOKUP = "M 308 190 L 402 190";
const RESULT = "M 478 190 L 548 190";

/** How Meetly turns two addresses into one station to meet at. */
export function MeetlyFlow() {
  return (
    <FlowPanel label="Diagram: two addresses go into Meetly, which uses the Google Maps API to find the midpoint and the nearest train station to it.">
      <Wire d={FROM_A} />
      <Wire d={FROM_B} />
      <Wire d={LOOKUP} />
      <Wire d={RESULT} />

      <FlowNode x={80} y={100} r={30} icon={FaMapMarkerAlt} label="Address A" />
      <FlowNode x={80} y={280} r={30} icon={FaMapMarkerAlt} label="Address B" />
      <FlowNode x={270} y={190} icon={FaCompass} label="Meetly" sub="finds the midpoint" accent />
      <FlowNode x={440} y={190} icon={FaMapMarkedAlt} label="Google Maps" sub="geocoding · places" />
      <FlowNode x={582} y={190} r={30} icon={FaTrain} label="Station" sub="to meet at" />

      <Packet loop={LOOP} path={FROM_A} from={0} to={1.8} />
      <Packet loop={LOOP} path={FROM_B} from={0.5} to={2.3} />
      <Packet loop={LOOP} path={LOOKUP} from={3} to={4.6} />
      <Packet loop={LOOP} path={RESULT} from={5.2} to={6.8} />
    </FlowPanel>
  );
}
