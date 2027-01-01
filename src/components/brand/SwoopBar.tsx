import { createTrack } from "@/lib/path";

/**
 * Geometry for the swoop-shaped progress bar. The same curve is used for the
 * real lesson and for the product mockups.
 */
export const SWOOP_BAR = {
  viewBox: "0 -10 612 116",
  d: "M22 26 C130 78 330 96 578 24",
} as const;

/** Static version for mockups. `value` runs from 0 to 1. */
export function SwoopBar({
  value,
  stops,
  className = "",
  fill = "#FFD21F",
}: {
  value: number;
  stops: number;
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox={SWOOP_BAR.viewBox}
      className={`block w-full ${className}`}
      fill="none"
      strokeLinecap="round"
    >
      <path d={SWOOP_BAR.d} stroke="#15161A" strokeWidth="38" />
      <path d={SWOOP_BAR.d} stroke="#FFFFFF" strokeWidth="24" />
      <path
        d={SWOOP_BAR.d}
        pathLength={1}
        strokeDasharray={`${value} 2`}
        stroke={fill}
        strokeWidth="24"
      />
      <SwoopBarStops count={stops} done={Math.floor(value * stops)} fill={fill} />
    </svg>
  );
}

const track = createTrack([
  [
    [22, 26],
    [130, 78],
    [330, 96],
    [578, 24],
  ],
]);

/**
 * Numbered stops, like the ones on Mags' flight path. Finished ones are ticked
 * off, and the next one up is blue, so the bar makes sense before you start.
 */
export function SwoopBarStops({
  count,
  done,
  fill = "#FFD21F",
}: {
  count: number;
  done: number;
  fill?: string;
}) {
  return Array.from({ length: count }, (_, index) => {
    const { x, y } = track.at((index + 1) / count);
    const finished = index < done;

    return (
      <g key={index} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}>
        <g key={finished ? "done" : "to-do"} className={finished ? "swoop-stop" : undefined}>
          <circle
            r="27"
            fill={finished ? fill : index === done ? "#CFEAFF" : "#FFFFFF"}
            stroke="#15161A"
            strokeWidth="7"
          />
          {finished ? (
            <path
              d="M-12 1 C-8 3 -5 7 -3 11 C1 0 6 -7 13 -11"
              stroke="#15161A"
              strokeWidth="7"
              strokeLinejoin="round"
            />
          ) : (
            <text
              y="11"
              textAnchor="middle"
              fontSize="31"
              fill="#15161A"
              className="font-display font-extrabold"
            >
              {index + 1}
            </text>
          )}
        </g>
      </g>
    );
  });
}
