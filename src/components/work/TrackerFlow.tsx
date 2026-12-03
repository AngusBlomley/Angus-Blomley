import { FaCamera, FaCog, FaCompass, FaSatelliteDish } from "react-icons/fa";
import { SiArduino, SiRaspberrypi } from "react-icons/si";
import { FlowNode, FlowPanel, Packet, Wire } from "./flow";

const LOOP = 9;
const inputs = [
  { label: "GPS", icon: FaSatelliteDish, y: 70 },
  { label: "IMU", icon: FaCompass, y: 190 },
  { label: "Camera", icon: FaCamera, y: 310 },
].map((input, i) => ({
  ...input,
  path: `M 98 ${input.y} L 160 ${input.y} L 160 190 L 232 190`,
  start: i * 0.5,
}));
const COMMANDS = "M 308 190 L 392 190";
const DRIVE = "M 468 190 L 540 190";

/** The celestial object tracker's control loop, from sensors to motors. */
export function TrackerFlow() {
  return (
    <FlowPanel label="Diagram: GPS, motion sensor and camera readings go to a Raspberry Pi, which calculates where to point and sends commands through an Arduino to the stepper motors.">
      {inputs.map((input) => (
        <Wire key={input.label} d={input.path} />
      ))}
      <Wire d={COMMANDS} />
      <Wire d={DRIVE} />

      {inputs.map((input) => (
        <FlowNode key={input.label} x={70} y={input.y} r={26} icon={input.icon} label={input.label} />
      ))}
      <FlowNode x={270} y={190} icon={SiRaspberrypi} label="Raspberry Pi" sub="Python · Skyfield" accent />
      <FlowNode x={430} y={190} icon={SiArduino} label="Arduino" sub="motor control" />
      <FlowNode x={574} y={190} r={30} icon={FaCog} label="Stepper motors" sub="aim the tracker" />

      {inputs.map((input) => (
        <Packet key={input.label} loop={LOOP} path={input.path} from={input.start} to={input.start + 1.8} />
      ))}
      <Packet loop={LOOP} path={COMMANDS} from={3.6} to={5.2} />
      <Packet loop={LOOP} path={DRIVE} from={5.6} to={7.2} />
    </FlowPanel>
  );
}
