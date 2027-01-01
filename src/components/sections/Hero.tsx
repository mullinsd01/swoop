import type { CSSProperties } from "react";
import { Mags } from "@/components/brand/Mags";
import { Underline } from "@/components/brand/Underline";
import { PlayOnce } from "@/components/PlayOnce";
import { ButtonLink } from "@/components/ui";
import { pilotCta } from "@/config";
import {
  PERCH,
  SCENE,
  TIMING,
  TRAIL_DASH,
  flights,
  heroKeyframes,
} from "@/lib/hero-flight";
import { Classroom, FallingSheet } from "./Classroom";

const percent = (part: number, whole: number) => `${((part / whole) * 100).toFixed(3)}%`;

const perch: CSSProperties = {
  left: percent(PERCH.left, SCENE.width),
  top: percent(PERCH.top, SCENE.height),
  width: percent(PERCH.width, SCENE.width),
};

const timing = {
  "--flight": `${TIMING.flight}ms`,
  "--sheet": `${TIMING.sheet}ms`,
  "--blink": `${TIMING.blink}ms`,
  "--wave": `${TIMING.wave}ms`,
} as CSSProperties;

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-clip bg-swoop"
    >
      <style>{heroKeyframes}</style>
      <PlayOnce
        after={TIMING.wave + 1200}
        className="hero-stage container-page"
        style={timing}
      >
        <div className="hero-copy">
          <h1 id="hero-title" className="text-mega short:text-[clamp(2.5rem,6.2vw,3.75rem)]">
            Teacher’s away?{" "}
            <span className="block">
              <Underline color="var(--feather)" className="hero-underline">
                Swoop in.
              </Underline>
            </span>
          </h1>
          <p className="mt-5 max-w-[42ch] text-[1.0625rem] font-medium text-balance sm:mt-7 sm:text-lead short:mt-3 short:text-[1.0625rem] short:leading-snug">
            Swoop turns casual lessons into lessons that count. Students do the
            work, and their teacher sees what they learned.
          </p>
          <div className="hero-buttons mt-5 flex flex-wrap gap-2 sm:mt-8 sm:gap-4 short:mt-3.5 short:gap-2">
            {/* Yellow is the main colour everywhere else, but white wins on yellow. */}
            <ButtonLink href="#pilot" tone="white">
              {pilotCta.label}
            </ButtonLink>
            <ButtonLink href="#lesson">Try a 60-second Swoop</ButtonLink>
          </div>
          <p className="mt-4 font-semibold max-sm:text-[0.9375rem] sm:mt-6 short:mt-3 short:text-[0.9375rem]">
            We’re pre-launch. First pilot schools wanted.
          </p>
        </div>

        <div className="hero-scene">
          <Classroom className="absolute inset-0 size-full overflow-visible" />

          <Trail className="hero-trail-narrow" d={flights.narrow.d} />
          <Trail className="hero-trail-wide" d={flights.wide.d} />

          <div className="hero-perch" style={perch}>
            <Mags label="Mags the magpie, perched on the back of an empty teacher’s chair, waving" />
          </div>

          <div
            className="hero-falling-sheet"
            style={{
              left: percent(246, SCENE.width),
              top: percent(396, SCENE.height),
              width: percent(116, SCENE.width),
            }}
          >
            <FallingSheet />
          </div>

          <div className="hero-flyer" style={perch}>
            <FallingSheet className="absolute top-[86%] left-[30%] w-[42%] -rotate-6" />
            <Mags mood="fly" className="relative" />
          </div>
        </div>
      </PlayOnce>
    </section>
  );
}

/** The ribbon that streaks out behind her and is gone by the time she lands. */
function Trail({ d, className }: { d: string; className: string }) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${SCENE.width} ${SCENE.height}`}
      className={`hero-trail ${className}`}
      fill="none"
      strokeLinecap="round"
    >
      <path d={d} pathLength={1} strokeDasharray={TRAIL_DASH} stroke="#15161A" strokeWidth="26" />
      <path d={d} pathLength={1} strokeDasharray={TRAIL_DASH} stroke="#FFFFFF" strokeWidth="14" />
    </svg>
  );
}
