"use client";

import { useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Mags } from "@/components/brand/Mags";
import { createTrack, type Cubic, type Point, type Track } from "@/lib/path";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Route = { track: Track; width: number; height: number; bird: number };

/** Mags keeps level with this point of the screen as you scroll. */
const EYE_LINE = 0.55;
/** Close enough to the end to stop flying and stand up straight. */
const LANDED = 0.985;

/** An S-bend that leaves and arrives vertically. Higher `sweep` is flatter. */
function bend(from: Point, to: Point, sweep: number): Cubic {
  const reach = (to[1] - from[1]) * sweep;
  return [from, [from[0], from[1] + reach], [to[0], to[1] - reach], to];
}

/**
 * Works out the route from wherever the step markers ended up, so the ribbon
 * always runs through them: a big zig-zag on wide screens, a gentle wander
 * down the left edge on phones. On phones it only ever wanders away from the
 * words, so Mags never flies in front of them.
 */
function planRoute(frame: HTMLElement): Route | null {
  const box = frame.getBoundingClientRect();
  const stops = Array.from(
    frame.querySelectorAll<HTMLElement>("[data-stop]"),
    (stop): Point => {
      const marker = stop.getBoundingClientRect();
      return [
        marker.left - box.left + marker.width / 2,
        marker.top - box.top + marker.height / 2,
      ];
    },
  );
  if (stops.length < 2) return null;

  const first = stops[0];
  const last = stops[stops.length - 1];
  const zigzag = Math.abs(stops[1][0] - first[0]) > 200;
  const bird = zigzag ? 150 : 68;
  const landing: Point = [last[0] + (zigzag ? 30 : 4), box.height - bird * 0.545];

  const curves: Cubic[] = [];
  if (zigzag) {
    // In from the top right, well clear of the heading.
    curves.push(bend([first[0] + 130, -60], first, 0.62));
    stops.slice(1).forEach((stop, i) => curves.push(bend(stops[i], stop, 0.92)));
    curves.push(bend(last, landing, 0.5));
  } else {
    // In from the left edge of the screen, below the introduction.
    curves.push([
      [-50, first[1] - 88],
      [first[0] - 8, first[1] - 88],
      [first[0], first[1] - 60],
      first,
    ]);
    stops.slice(1).forEach((stop, i) => {
      const from = stops[i];
      const middle: Point = [from[0] - 14, (from[1] + stop[1]) / 2];
      curves.push(bend(from, middle, 0.45), bend(middle, stop, 0.45));
    });
    curves.push(bend(last, landing, 0.45));
  }

  return { track: createTrack(curves), width: box.width, height: box.height, bird };
}

export function FlightPath({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const ribbon = useRef<SVGGElement>(null);
  const bird = useRef<HTMLDivElement>(null);
  const [route, setRoute] = useState<Route | null>(null);
  const [landed, setLanded] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = frame.current;
    if (!node) return;

    const resize = new ResizeObserver(() => setRoute(planRoute(node)));
    resize.observe(node);

    const visibility = new IntersectionObserver(([entry]) =>
      setOnScreen(entry.isIntersecting),
    );
    visibility.observe(node);

    return () => {
      resize.disconnect();
      visibility.disconnect();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: frame,
    offset: [`start ${EYE_LINE}`, `end ${EYE_LINE}`],
  });

  const target = useTransform(scrollYProgress, (scrolled) =>
    route ? route.track.fractionAtY(scrolled * route.height) : 0,
  );
  const flown = useSpring(target, { stiffness: 130, damping: 26, mass: 0.7 });

  /** Written straight onto the page, because it happens on every frame. */
  function draw(fraction: number) {
    if (!route || !ribbon.current || !bird.current) return;
    const { x, y, angle } = route.track.at(fraction);
    const tilt = fraction > LANDED ? 0 : 20 * Math.sin((2 * angle * Math.PI) / 180);
    const left = x - route.bird / 2;
    const top = y - route.bird * 0.545;
    bird.current.style.transform = `translate(${left}px, ${top}px) rotate(${tilt}deg)`;
    // The gap is longer than the path, so the dash never starts a second time.
    ribbon.current.style.strokeDasharray = `${fraction} 2`;
  }

  useMotionValueEvent(flown, "change", (fraction) => {
    setLanded(fraction > LANDED);
    if (!reducedMotion) draw(fraction);
  });

  // With reduced motion there's no flight, just where it ends up.
  useLayoutEffect(() => draw(reducedMotion ? 1 : flown.get()));

  const standing = landed || reducedMotion;
  const wide = (route?.bird ?? 0) > 100;

  return (
    <div ref={frame} className="relative">
      {route && (
        <svg
          aria-hidden
          width={route.width}
          height={route.height}
          className="pointer-events-none absolute inset-0 overflow-visible"
          fill="none"
          strokeLinecap="round"
        >
          <path d={route.track.d} stroke="#FFFFFF" strokeWidth={wide ? 18 : 10} />
          <g ref={ribbon}>
            <path d={route.track.d} pathLength={1} stroke="#15161A" strokeWidth={wide ? 30 : 18} />
            <path d={route.track.d} pathLength={1} stroke="#FFD21F" strokeWidth={wide ? 20 : 10} />
          </g>
        </svg>
      )}

      {children}

      {route && (
        <div
          ref={bird}
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 z-20"
          style={{ width: route.bird }}
        >
          <Mags mood={standing ? "wave" : "fly"} steep={!wide} paused={!onScreen} />
        </div>
      )}
    </div>
  );
}
