"use client";

import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useMediaQuery } from "@/lib/use-media-query";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Matches the `pinned:` variant in globals.css, which does the actual pinning. */
const PINNED =
  "(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference) and (scripting: enabled)";

/**
 * Fifty minutes go past as you scroll, and nothing else happens. On large
 * screens the scene holds still while the clock runs, which is the point.
 */
export function LostPeriod({ children }: { children: ReactNode }) {
  const section = useRef<HTMLDivElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const pinned = useMediaQuery(PINNED);

  const { scrollYProgress } = useScroll(
    pinned
      ? { target: section, offset: ["start 0.45", "end end"] }
      : { target: visual, offset: ["start 0.85", "end 0.45"] },
  );
  const elapsed = useSpring(scrollYProgress, { stiffness: 220, damping: 40 });

  /** Left unset, the clock shows the end of the period. */
  function setClock(share: number | null) {
    visual.current?.style.setProperty("--elapsed", share === null ? null : String(share));
  }

  useMotionValueEvent(elapsed, "change", (share) => {
    if (!reducedMotion) setClock(share);
  });
  useLayoutEffect(() => setClock(reducedMotion ? null : elapsed.get()));

  return (
    <div ref={section} className="pinned:h-[185svh]">
      <div className="container-page section-space grid items-center gap-x-10 gap-y-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] pinned:sticky pinned:top-0 pinned:h-svh pinned:pt-20 pinned:pb-0">
        <div>{children}</div>
        <div ref={visual} className="relative mx-auto w-full max-w-[min(34rem,70svh)]">
          <Worksheet />
          <Clock />
        </div>
      </div>
    </div>
  );
}

const CENTRE = 260;
const ticks = Array.from({ length: 60 }, (_, minute) => minute);
const numerals = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

function onDial(angle: number, radius: number) {
  const radians = ((angle - 90) * Math.PI) / 180;
  return [
    Number((CENTRE + radius * Math.cos(radians)).toFixed(2)),
    Number((CENTRE + radius * Math.sin(radians)).toFixed(2)),
  ] as const;
}

/** Period 3 runs from 11:10 to 12:00. Angles are clockwise from twelve. */
const MINUTE_HAND = 60;
const HOUR_HAND = 335;

const arcStart = onDial(MINUTE_HAND, 236);
const arcEnd = onDial(0, 236);

/** Moves a hand from `start` round to twelve as the period goes by. */
const handStyle = (start: number) => ({
  transform: `rotate(calc(${start}deg + ${360 - start}deg * var(--elapsed, 1)))`,
  transformBox: "view-box" as const,
  transformOrigin: `${CENTRE}px ${CENTRE}px`,
});

function Clock() {
  return (
    <svg
      role="img"
      aria-label="A wall clock runs through a 50-minute period, from ten past eleven to twelve o’clock."
      viewBox="0 0 520 520"
      className="relative mb-[34%] ml-auto block w-[84%]"
    >
      {/* Keeps the white rim separate from the worksheet behind it. */}
      <circle cx={CENTRE} cy={CENTRE} r="258" fill="#15161A" />
      <circle cx={CENTRE} cy={CENTRE} r="236" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="40" />
      <circle cx={CENTRE} cy={CENTRE} r="236" fill="none" stroke="#CFEAFF" strokeWidth="28" />
      {/* The gap is longer than the path, so the dash never starts a second time. */}
      <path
        d={`M${arcStart.join(" ")} A236 236 0 1 1 ${arcEnd.join(" ")}`}
        pathLength={1}
        fill="none"
        stroke="#FFD21F"
        strokeWidth="28"
        style={{ strokeDasharray: "var(--elapsed, 1) 2" }}
      />
      <circle cx={CENTRE} cy={CENTRE} r="220" fill="#FFFFFF" stroke="#15161A" strokeWidth="6" />

      <g stroke="#15161A" strokeLinecap="round">
        {ticks.map((tick) => {
          const major = tick % 5 === 0;
          const [x1, y1] = onDial(tick * 6, 204);
          const [x2, y2] = onDial(tick * 6, major ? 184 : 196);
          return <path key={tick} d={`M${x1} ${y1} L${x2} ${y2}`} strokeWidth={major ? 9 : 4} />;
        })}
      </g>
      <g
        fill="#15161A"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
        fontSize="38"
        letterSpacing="-1"
      >
        {numerals.map((numeral, index) => {
          const [x, y] = onDial(index * 30, 156);
          return (
            <text key={numeral} x={x} y={y + 13}>
              {numeral}
            </text>
          );
        })}
      </g>

      <g stroke="#15161A" strokeLinecap="round">
        <path d={`M${CENTRE} ${CENTRE + 22} V${CENTRE - 82}`} strokeWidth="20" style={handStyle(HOUR_HAND)} />
        <path d={`M${CENTRE} ${CENTRE + 30} V${CENTRE - 128}`} strokeWidth="14" style={handStyle(MINUTE_HAND)} />
      </g>
      <circle cx={CENTRE} cy={CENTRE} r="17" fill="#FF7F9F" stroke="#15161A" strokeWidth="6" />
    </svg>
  );
}

function Worksheet() {
  return (
    <div className="absolute bottom-0 left-0 w-[45%] -rotate-[7deg]">
      <svg
        role="img"
        aria-label="A worksheet with nothing written on it."
        viewBox="0 0 240 310"
        className="block w-full"
        fill="none"
        stroke="#15161A"
        strokeLinecap="round"
      >
        <rect x="3" y="3" width="234" height="304" rx="14" fill="#FFFFFF" strokeWidth="6" />
        <g fill="#15161A" stroke="none">
          <text x="22" y="46" fontSize="24" letterSpacing="-0.8" style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}>
            Worksheet
          </text>
          <g fontSize="17" style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}>
            <text x="24" y="78">Name</text>
            <text x="24" y="120">1.</text>
            <text x="24" y="206">2.</text>
          </g>
        </g>
        <g strokeWidth="3.5">
          <path d="M76 80 H214" />
          <path d="M46 122 H214 M24 148 H214 M24 174 H214" />
          <path d="M46 208 H214 M24 234 H214 M24 260 H214 M24 286 H160" />
        </g>
      </svg>
      <span className="absolute -right-6 bottom-[7%] rotate-[13deg] rounded-full border-[3px] border-magpie bg-galah px-3 py-1 text-sm leading-tight font-bold text-magpie sm:px-4 sm:text-base">
        Still blank
      </span>
    </div>
  );
}
