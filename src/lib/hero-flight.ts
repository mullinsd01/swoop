import { createTrack, type Cubic, type Track } from "./path";

/**
 * Mags' entrance, as CSS keyframes.
 *
 * It's CSS rather than JavaScript so it starts with the first paint, doesn't
 * wait for hydration, and leaves everything in its finished position if it
 * can't run. Only `transform`, `opacity` and the trail's path length animate.
 */

/** The classroom is drawn in an 820 x 640 space. */
export const SCENE = { width: 820, height: 640 } as const;

/** Where Mags ends up, perched on the back of the chair. */
export const PERCH = { left: 541, top: 36, width: 274, height: 300 } as const;

/** Timeline in milliseconds. */
export const TIMING = {
  flight: 1050,
  sheet: 480,
  blink: 1580,
  wave: 1660,
} as const;

const landing = {
  x: PERCH.left + PERCH.width / 2,
  y: PERCH.top + PERCH.height / 2,
};

/**
 * Desktop: in from the top right corner, down across the whiteboard, a skim
 * over the desk, then back up to the chair. It stays under the headline.
 */
const wideCurves: Cubic[] = [
  [[1010, -400], [890, -40], [420, 60], [250, 230]],
  [[250, 230], [176, 304], [262, 410], [430, 388]],
  [[430, 388], [564, 370], [650, 300], [landing.x, landing.y]],
];

/** Phones: in from the left, under the buttons. */
const narrowCurves: Cubic[] = [
  [[-340, 130], [-200, 262], [60, 372], [320, 380]],
  [[320, 380], [500, 384], [640, 310], [landing.x, landing.y]],
];

export const flights = {
  wide: createTrack(wideCurves),
  narrow: createTrack(narrowCurves),
};

const STEPS = 22;
const TRAIL = 0.34;

const cqw = (units: number) => `${((units / SCENE.width) * 100).toFixed(2)}cqw`;

/** Lean into the direction of travel: nose down in a dive, up in a climb. */
const bank = (angle: number) => 22 * Math.sin((2 * angle * Math.PI) / 180);

/**
 * Speed comes from height, the way it does for a real bird: she picks it up in
 * the dive and trades it back for height on the way up to the chair.
 */
function timeline(track: Track) {
  const top = Math.min(track.at(0).y, track.at(1).y);
  const speedAt = (y: number) => Math.sqrt(1 + (y - top) / 90);
  const arrivals = [0];

  for (let step = 1; step <= STEPS; step++) {
    const middle = track.at((step - 0.5) / STEPS);
    arrivals.push(arrivals[step - 1] + 1 / speedAt(middle.y));
  }

  const total = arrivals[STEPS];
  return arrivals.map((arrival, step) => ({
    percent: ((arrival / total) * 100).toFixed(2),
    fraction: step / STEPS,
  }));
}

function flightKeyframes(name: string, track: Track) {
  const stops = timeline(track);

  const bird = stops.map(({ percent, fraction }) => {
    const { x, y, angle } = track.at(fraction);
    const settle = 1 - fraction ** 3;
    const tilt = bank(angle) * settle;
    const scale = 1 + 0.5 * (1 - fraction) ** 2;
    return `${percent}%{opacity:1;transform:translate(${cqw(x - landing.x)},${cqw(
      y - landing.y,
    )}) rotate(${tilt.toFixed(1)}deg) scale(${scale.toFixed(3)})}`;
  });

  const trail = stops.map(
    ({ percent, fraction }) =>
      `${(Number(percent) * 0.82).toFixed(2)}%{opacity:1;stroke-dashoffset:${(
        TRAIL - fraction
      ).toFixed(3)}}`,
  );

  return [
    `@keyframes ${name}{${bird.join("")}}`,
    `@keyframes ${name}-trail{${trail.join("")}99%{opacity:1;stroke-dashoffset:-1}100%{opacity:0;stroke-dashoffset:-1}}`,
  ].join("");
}

export const TRAIL_DASH = `${TRAIL} 2`;

export const heroKeyframes =
  flightKeyframes("hero-flight-wide", flights.wide) +
  flightKeyframes("hero-flight-narrow", flights.narrow);
