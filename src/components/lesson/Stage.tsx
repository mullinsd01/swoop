"use client";

import { useEffect, useState } from "react";
import {
  FALL_TIME,
  FASTER_LAUNCH,
  FIRST_LAUNCH,
  SLOW_MOTION,
  TABLE_HEIGHT,
  fallen,
  travelled,
} from "@/lib/projectile";
import type { Question } from "@/lib/lesson";

/* Drawing units. 250 of them make a metre, so everything is to scale. */
const METRE = 250;
const WIDTH = 600;
const HEIGHT = 384;
const FLOOR = 300;
const RADIUS = 15;
const TABLE_TOP = FLOOR - TABLE_HEIGHT * METRE;
const TABLE_LEFT = 82;
const TABLE_EDGE = 250;
const DROP_X = 42;
const START_Y = TABLE_TOP - RADIUS;

const INK = "#15161A";
const YELLOW = "#FFD21F";
const SKY = "#CFEAFF";
const WHITE = "#FFFFFF";

/** Far enough past the edges to fill the frame, whatever shape it's stretched to. */
const BLEED = 600;

type BallSpec = {
  from: number;
  speed: number;
  fill: string;
  label?: string;
  /** Where the label starts. Left out, it's centred over the ball. */
  labelX?: number;
};
/** A line on the floor: a running clock, or how far the ball got. */
type Reading = { label: string; distance?: string };
type Scene = {
  balls: readonly [BallSpec, BallSpec];
  /** In the same order as the balls, and in their colours. */
  readings: readonly [Reading, Reading];
  /** What happened last time, one line above the other. */
  reminder?: readonly [string, string];
};

const dropped: BallSpec = { from: DROP_X, speed: 0, fill: WHITE, label: "Dropped", labelX: 18 };
const faster: BallSpec = {
  from: TABLE_EDGE,
  speed: FASTER_LAUNCH,
  fill: YELLOW,
  label: "Twice as fast",
  labelX: 178,
};

const scenes: readonly Scene[] = [
  {
    balls: [dropped, { from: TABLE_EDGE, speed: FIRST_LAUNCH, fill: YELLOW, label: "Launched" }],
    readings: [{ label: "Dropped" }, { label: "Launched" }],
  },
  {
    balls: [dropped, faster],
    readings: [{ label: "Dropped" }, { label: "Twice as fast" }],
    reminder: ["Last time", `${FALL_TIME.toFixed(2)} s`],
  },
  {
    balls: [{ from: TABLE_EDGE, speed: FIRST_LAUNCH, fill: WHITE }, faster],
    readings: [
      { label: "First launch", distance: "0.6 m" },
      { label: "Twice as fast", distance: "1.2 m" },
    ],
  },
];

const ballX = (ball: BallSpec, time: number) => ball.from + travelled(ball.speed, time) * METRE;
const ballY = (time: number) => START_Y + fallen(time) * METRE;
const strobe = [0.25, 0.5, 0.75].map((share) => share * FALL_TIME);

/**
 * The physics, drawn to scale. One clock drives every ball, so they can't drift
 * apart. With reduced motion it goes straight to the finished strobe diagram.
 */
export function Stage({
  step,
  picture,
  solved,
  still,
  replays,
}: {
  step: number;
  picture: Question["picture"];
  solved: boolean;
  still: boolean;
  /** Goes up each time someone asks to watch it again. */
  replays: number;
}) {
  const scene = scenes[step];
  const [near, far] = scene.balls;
  const comparesDistance = step === 2;

  const [clock, setClock] = useState(0);
  // With reduced motion there's no run, just the result.
  const time = !solved ? 0 : still ? FALL_TIME : clock;
  const landed = time >= FALL_TIME;

  useEffect(() => {
    if (!solved || still) return;

    let frame = 0;
    let startedAt: number | undefined;
    const tick = (now: number) => {
      startedAt ??= now + 120;
      const seconds = Math.max(0, now - startedAt) / 1000 / SLOW_MOTION;
      setClock(Math.min(seconds, FALL_TIME));
      if (seconds < FALL_TIME) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [solved, still, replays]);

  // In the exit question, the first launch has already happened.
  const alreadyLanded = comparesDistance && !solved;
  const nearTime = alreadyLanded ? FALL_TIME : time;

  return (
    <div className="lesson-picture">
      <svg
        role="img"
        aria-label={solved ? picture.after : picture.before}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMax meet"
        className="block size-full"
        fill="none"
        stroke={INK}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* The frame itself is black, so the floor is whatever the wall doesn't cover. */}
        <rect x={-BLEED} y={-BLEED} width={WIDTH + BLEED * 2} height={BLEED + FLOOR} fill={SKY} stroke="none" />

        {strobe.map((at) => (
          <Level key={at} at={at} near={near} far={far} shown={time > at} />
        ))}
        <Desk />
        {strobe.map((at, index) => (
          <g key={at}>
            {/* The first one would sit under the arrow until the ball has gone. */}
            {(index > 0 || !alreadyLanded) && <Ghost at={at} ball={near} shown={nearTime > at} />}
            <Ghost at={at} ball={far} shown={time > at} />
          </g>
        ))}

        <g
          transform={`translate(0 ${FLOOR + 10})`}
          stroke="none"
          fontWeight="500"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {scene.readings.map(({ label, distance }, row) => (
            <g key={label} fill={rowColours[row]}>
              <text x="18" y={em(baseline(row))}>
                {label}
              </text>
              {!distance && (
                <text x="10.2em" y={em(baseline(row))} textAnchor="end" fontWeight="700">
                  {`${time.toFixed(2)} s`}
                </text>
              )}
              {distance && (row === 0 || landed) && (
                <Ruler row={row} to={ballX(scene.balls[row], FALL_TIME)} distance={distance} />
              )}
              {/* Keep the answer to the exit question quiet until the ball has landed. */}
              {distance && row > 0 && !landed && (
                <text x={TABLE_EDGE} y={em(baseline(row))} fontWeight="700">
                  ?
                </text>
              )}
            </g>
          ))}
          {scene.reminder?.map((line, row) => (
            <text key={line} x="582" y={em(baseline(row))} textAnchor="end" fill={WHITE}>
              {line}
            </text>
          ))}
        </g>

        {time === 0 && (
          <g strokeWidth="7">
            {!comparesDistance && <Arrow x={DROP_X} y={START_Y + 32} length={32} down />}
            <Arrow
              x={TABLE_EDGE + 30}
              y={START_Y}
              length={far.speed === FASTER_LAUNCH ? 88 : 44}
            />
          </g>
        )}

        <g fill={INK} stroke="none" fontWeight="700">
          {scene.balls.map(
            ({ label, labelX, from }) =>
              label && (
                <text
                  key={label}
                  x={labelX ?? from}
                  y={START_Y - 32}
                  textAnchor={labelX ? "start" : "middle"}
                >
                  {label}
                </text>
              ),
          )}
          {solved && !still && (
            <text x="582" y={START_Y - 32} textAnchor="end" fontWeight="500">
              Slow motion
            </text>
          )}
        </g>

        <Ball time={nearTime} ball={near} />
        <Ball time={time} ball={far} />
        {landed && (
          <>
            <Impact x={ballX(near, FALL_TIME)} />
            <Impact x={ballX(far, FALL_TIME)} />
          </>
        )}
      </svg>
    </div>
  );
}

function Ball({ time, ball }: { time: number; ball: BallSpec }) {
  return (
    <circle
      transform={`translate(${ballX(ball, time).toFixed(2)} ${ballY(time).toFixed(2)})`}
      r={RADIUS}
      fill={ball.fill}
      strokeWidth="6"
    />
  );
}

/** Where the ball was, a quarter of the fall at a time. */
function Ghost({ at, ball, shown }: { at: number; ball: BallSpec; shown: boolean }) {
  if (!shown) return null;
  return (
    <circle
      cx={ballX(ball, at)}
      cy={ballY(at)}
      r={RADIUS - 2}
      fill={ball.fill}
      strokeWidth="3"
      strokeDasharray="3 6"
    />
  );
}

/** Joins the two balls at the same moment, to show they're always level. */
function Level({
  at,
  near,
  far,
  shown,
}: {
  at: number;
  near: BallSpec;
  far: BallSpec;
  shown: boolean;
}) {
  if (!shown) return null;
  return (
    <path
      d={`M${ballX(near, at)} ${ballY(at)} H${ballX(far, at)}`}
      strokeWidth="3"
      strokeDasharray="1 9"
    />
  );
}

/** A school desk. Its right-hand edge is where every launch starts. */
function Desk() {
  const legs = FLOOR - TABLE_TOP - 10;
  return (
    <g fill={WHITE} strokeWidth="6">
      <rect x={TABLE_LEFT + 24} y={TABLE_TOP + 10} width={TABLE_EDGE - TABLE_LEFT - 48} height="84" />
      <rect x={TABLE_LEFT + 10} y={TABLE_TOP + 10} width="20" height={legs} />
      <rect x={TABLE_EDGE - 30} y={TABLE_TOP + 10} width="20" height={legs} />
      <rect x={TABLE_LEFT} y={TABLE_TOP} width={TABLE_EDGE - TABLE_LEFT} height="20" rx="7" />
    </g>
  );
}

function Arrow({ x, y, length, down = false }: { x: number; y: number; length: number; down?: boolean }) {
  return (
    <path
      transform={`translate(${x} ${y})${down ? " rotate(90)" : ""}`}
      d={`M0 0 H${length} m-13 -12 L${length} 0 L${length - 13} 12`}
    />
  );
}

function Impact({ x }: { x: number }) {
  return (
    <path
      className="lesson-impact"
      d={`M${x - 27} ${FLOOR - 12} l-11 -7 M${x + 27} ${FLOOR - 12} l11 -7 M${x - 22} ${FLOOR - 29} l-8 -11 M${x + 22} ${FLOOR - 29} l8 -11`}
      strokeWidth="5"
    />
  );
}

const rowColours = [WHITE, YELLOW] as const;

/* The floor is laid out in ems, because its words are bigger on small screens. */
const em = (value: number) => `${value.toFixed(2)}em`;
const baseline = (row: number) => 1 + row * 1.15;

/** A distance, written along its line like a measurement on a plan. */
function Ruler({ row, to, distance }: { row: number; to: number; distance: string }) {
  const middle = baseline(row) - 0.35;
  return (
    <>
      <g stroke={rowColours[row]} strokeWidth="5">
        <line x1={TABLE_EDGE} x2={to} y1={em(middle)} y2={em(middle)} />
        {[TABLE_EDGE, to].map((x) => (
          <line key={x} x1={x} x2={x} y1={em(middle - 0.33)} y2={em(middle + 0.33)} />
        ))}
      </g>
      {/* The thick black outline breaks the line around the words. */}
      <text
        x={(TABLE_EDGE + to) / 2}
        y={em(baseline(row))}
        textAnchor="middle"
        fontWeight="700"
        stroke={INK}
        strokeWidth="22"
        paintOrder="stroke"
      >
        {distance}
      </text>
    </>
  );
}
