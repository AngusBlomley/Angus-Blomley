import { FaShoppingCart, FaTools, FaUser } from "react-icons/fa";
import { FlowLabel, FlowNode, FlowPanel, Packet, Wire } from "./flow";

const LOOP = 9;
const ORDER = "M 128 150 L 232 150";
const MAIL_IN = "M 308 150 L 412 150";
const RETURN = "M 450 244 L 450 310 L 90 310 L 90 226";

/** String Box's mail-in service, from order to restrung racquet. */
export function StringBoxFlow() {
  return (
    <FlowPanel label="Diagram: a player places an order online, mails the racquet to the workshop, and receives it back freshly strung.">
      <Wire d={ORDER} />
      <Wire d={MAIL_IN} />
      <Wire d={RETURN} />
      <FlowLabel x={180} y={138}>order</FlowLabel>
      <FlowLabel x={360} y={138}>mail-in</FlowLabel>
      <FlowLabel x={270} y={332}>racquet returned, freshly strung</FlowLabel>

      <FlowNode x={90} y={150} icon={FaUser} label="Player" />
      <FlowNode x={270} y={150} icon={FaShoppingCart} label="Online order" sub="serverless functions" accent />
      <FlowNode x={450} y={150} icon={FaTools} label="Workshop" sub="hand stringing" />

      <Packet loop={LOOP} path={ORDER} from={0} to={1.6} />
      <Packet loop={LOOP} path={MAIL_IN} from={2} to={3.6} />
      <Packet loop={LOOP} path={RETURN} from={4.6} to={8.2} />
    </FlowPanel>
  );
}
