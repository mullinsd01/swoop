/**
 * Small toolkit for the signature "swoop" line: build a smooth path from cubic
 * curves, then ask where something is after travelling part of the way along it.
 *
 * It is plain arithmetic (no DOM), so the same path can drive server-rendered
 * keyframes in the hero and scroll position in "How it works".
 */

export type Point = readonly [x: number, y: number];
export type Cubic = readonly [start: Point, c1: Point, c2: Point, end: Point];

export type TrackPoint = {
  x: number;
  y: number;
  /** Direction of travel in degrees. 0 is right, 90 is down. */
  angle: number;
};

export type Track = {
  /** The `d` attribute for an SVG path. */
  d: string;
  length: number;
  /** Position after travelling `fraction` (0 to 1) of the total length. */
  at: (fraction: number) => TrackPoint;
  /** How far along the track it first reaches height `y`. Assumes it only goes down. */
  fractionAtY: (y: number) => number;
};

function pointOnCubic([p0, p1, p2, p3]: Cubic, t: number): Point {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return [
    a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
    a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
  ];
}

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

const round = (n: number) => Math.round(n * 100) / 100;

export function createTrack(curves: readonly Cubic[], stepsPerCurve = 48): Track {
  const points: (TrackPoint & { travelled: number })[] = [];
  let travelled = 0;

  curves.forEach((curve, index) => {
    for (let step = index === 0 ? 0 : 1; step <= stepsPerCurve; step++) {
      const [x, y] = pointOnCubic(curve, step / stepsPerCurve);
      const previous = points.at(-1);
      if (previous) travelled += Math.hypot(x - previous.x, y - previous.y);
      const angle = previous
        ? (Math.atan2(y - previous.y, x - previous.x) * 180) / Math.PI
        : 0;
      points.push({ x, y, angle, travelled });
    }
  });

  if (points.length > 1) points[0].angle = points[1].angle;
  const length = travelled;

  /** Binary search for the pair of samples either side of `value`. */
  function locate(value: number, read: (p: (typeof points)[number]) => number) {
    let low = 0;
    let high = points.length - 1;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (read(points[middle]) <= value) low = middle;
      else high = middle;
    }
    const from = points[low];
    const to = points[high];
    const span = read(to) - read(from);
    const t = span > 0 ? Math.min(1, Math.max(0, (value - read(from)) / span)) : 0;
    return { from, to, t };
  }

  const d = curves
    .map(([p0, p1, p2, p3], index) => {
      const move = index === 0 ? `M${round(p0[0])} ${round(p0[1])} ` : "";
      const curve = [p1, p2, p3].map(([x, y]) => `${round(x)} ${round(y)}`).join(" ");
      return `${move}C${curve}`;
    })
    .join(" ");

  return {
    d,
    length,
    at(fraction) {
      const { from, to, t } = locate(fraction * length, (p) => p.travelled);
      return {
        x: mix(from.x, to.x, t),
        y: mix(from.y, to.y, t),
        angle: mix(from.angle, to.angle, t),
      };
    },
    fractionAtY(y) {
      const { from, to, t } = locate(y, (p) => p.y);
      return length > 0 ? mix(from.travelled, to.travelled, t) / length : 0;
    },
  };
}
