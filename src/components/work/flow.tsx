import type { ReactNode } from "react";
import type { IconType } from "react-icons";

/**
 * Building blocks for the looping data-flow diagrams. Each diagram is an SVG
 * on a 640 x 380 canvas: soft-cornered square nodes joined by right-angled wires, with
 * packets that travel the wires in turn. The motion is plain SVG animation,
 * so the diagrams need no JavaScript, and the packets are hidden for
 * visitors who ask for reduced motion.
 */

const ACCENT = "fill-indigo-500 dark:fill-indigo-400";
/** The corner radius of nodes, in canvas units. */
export const CORNER = 6;
const MONO = "var(--font-ibm-plex-mono), ui-monospace, monospace";

export function FlowPanel({
  label,
  boxed = false,
  band,
  children,
}: {
  /** What the diagram says, for screen readers. */
  label: string;
  /** Draw it in a panel, to sit beside screenshots of the same size. */
  boxed?: boolean;
  /** For a diagram that only uses part of the canvas: the top and height of the band to show. */
  band?: [top: number, height: number];
  children: ReactNode;
}) {
  const [top, height] = band ?? [-16, 412];
  return (
    <div
      style={{ aspectRatio: `688 / ${height}` }}
      className={`w-full ${
        boxed
          ? "rounded-lg shadow-xl bg-black/[0.03] dark:bg-white/5 border border-black/5 dark:border-white/10 overflow-hidden"
          : ""
      }`}
    >
      <svg
        viewBox={`-24 ${top} 688 ${height}`}
        className="w-full h-full text-theme-text-light dark:text-theme-text-dark"
        role="img"
        aria-label={label}
        fontFamily={MONO}
      >
        <defs>
          <marker
            id="flow-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 8 4 L 0 8 z" fill="currentColor" fillOpacity="0.55" />
          </marker>
        </defs>
        {children}
      </svg>
    </div>
  );
}

/** A line that packets travel along, with an arrowhead where it arrives. */
export function Wire({ d, faint = false }: { d: string; faint?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeOpacity={faint ? 0.2 : 0.4}
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeDasharray={faint ? "3 5" : undefined}
      markerEnd={faint ? undefined : "url(#flow-arrow)"}
    />
  );
}

/**
 * A square that travels a path during one slice of the loop (from and to,
 * in seconds) and is hidden for the rest, so the legs of a journey play in
 * turn.
 */
export function Packet({
  path,
  from,
  to,
  loop,
}: {
  path: string;
  from: number;
  to: number;
  /** The length of the whole loop, in seconds. */
  loop: number;
}) {
  const a = from / loop;
  const b = to / loop;
  const fade = Math.min(0.02, (b - a) / 4);
  return (
    <rect
      x="-4.5"
      y="-4.5"
      width="9"
      height="9"
      rx="2"
      opacity="0"
      className={`${ACCENT} motion-reduce:hidden`}
    >
      <animateMotion
        dur={`${loop}s`}
        repeatCount="indefinite"
        path={path}
        calcMode="linear"
        keyPoints="0;0;1;1"
        keyTimes={`0;${a};${b};1`}
      />
      <animate
        attributeName="opacity"
        dur={`${loop}s`}
        repeatCount="indefinite"
        values="0;0;1;1;0;0"
        keyTimes={`0;${a};${a + fade};${b - fade};${b};1`}
      />
    </rect>
  );
}

/** A square node with an icon, and a label below it or to its right. */
export function FlowNode({
  x,
  y,
  r = 36,
  icon: Icon,
  label,
  sub,
  side = "below",
  accent = false,
  muted = false,
}: {
  x: number;
  y: number;
  /** Half the node's width. */
  r?: number;
  icon: IconType;
  label: string;
  /** A second, quieter line under the label. */
  sub?: string;
  side?: "below" | "right";
  /** Fill the node with the accent colour. */
  accent?: boolean;
  muted?: boolean;
}) {
  const size = Math.round(r * 0.9);
  const below = side === "below";
  const tx = below ? x : x + r + 12;
  const ty = below ? y + r + 26 : sub ? y - 3 : y + 5;
  return (
    <g fill="currentColor" opacity={muted ? 0.45 : 1}>
      {accent ? (
        <rect x={x - r} y={y - r} width={r * 2} height={r * 2} rx={CORNER} className={ACCENT} />
      ) : (
        <rect
          x={x - r}
          y={y - r}
          width={r * 2}
          height={r * 2}
          rx={CORNER}
          fillOpacity="0.05"
          stroke="currentColor"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
      )}
      <Icon
        x={x - size / 2}
        y={y - size / 2}
        size={size}
        color={accent ? "white" : undefined}
        aria-hidden="true"
      />
      <text x={tx} y={ty} textAnchor={below ? "middle" : "start"} fontSize="13" fontWeight="600">
        {label}
      </text>
      {sub && (
        <text
          x={tx}
          y={ty + 19}
          textAnchor={below ? "middle" : "start"}
          fontSize="11.5"
          fillOpacity="0.6"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

/** A small capital caption, usually naming what travels along a wire. */
export function FlowLabel({
  x,
  y,
  children,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill="currentColor"
      fillOpacity="0.6"
      fontSize="11"
      letterSpacing="1.2"
      style={{ textTransform: "uppercase" }}
    >
      {children}
    </text>
  );
}
