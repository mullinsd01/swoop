"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type Mood =
  | "idle"
  | "wave"
  | "nod"
  | "think"
  | "cheer"
  | "fly"
  | "confused";

type MagsProps = {
  mood?: Mood;
  /** Which way her eyes point when she isn't busy. */
  look?: "ahead" | "left" | "right" | "down";
  /** Describe her when she matters to the story. Leave out when decorative. */
  label?: string;
  /** Flying straight down, wings held high. Much narrower than a glide. */
  steep?: boolean;
  /** Freeze looping movement, for example while she's off screen. */
  paused?: boolean;
  className?: string;
};

const INK = "#15161A";
const YELLOW = "#FFD21F";
const SKY = "#CFEAFF";
const WHITE = "#FFFFFF";

/** Blinks every three to seven seconds, because a perfect rhythm looks robotic. */
function useBlink(enabled: boolean) {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let timer: ReturnType<typeof setTimeout>;

    const open = () => {
      setBlinking(false);
      timer = setTimeout(shut, 3000 + Math.random() * 4000);
    };
    const shut = () => {
      setBlinking(true);
      timer = setTimeout(open, 130);
    };

    timer = setTimeout(shut, 1600 + Math.random() * 2400);
    return () => {
      clearTimeout(timer);
      setBlinking(false);
    };
  }, [enabled]);

  return blinking;
}

export function Mags({
  mood = "idle",
  look = "ahead",
  label,
  steep = false,
  paused = false,
  className = "",
}: MagsProps) {
  const reducedMotion = useReducedMotion();
  const blinking = useBlink(
    !reducedMotion && !paused && (mood === "idle" || mood === "wave"),
  );

  return (
    <svg
      viewBox="0 0 640 700"
      className={`mags ${className}`}
      data-mood={mood}
      data-look={look}
      data-blink={blinking}
      data-steep={steep}
      data-paused={paused}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
    >
      {mood === "fly" ? <Flying /> : <Standing />}
    </svg>
  );
}

function Standing() {
  return (
    <g className="mags-figure">
      <g
        className="mags-legs"
        fill="none"
        stroke={INK}
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M252 590 L252 678 M252 678 L212 690 M252 678 L254 692 M252 678 L292 690" />
        <path d="M352 590 L352 678 M352 678 L312 690 M352 678 L354 692 M352 678 L392 690" />
      </g>
      <g className="mags-upper">
        <path
          className="mags-tail"
          d="M150 470 L40 590 L92 596 L96 640 L230 560 Z"
          fill={INK}
          stroke={INK}
          strokeWidth="18"
          strokeLinejoin="round"
        />
        <g className="mags-wing" stroke={INK} strokeWidth="16" strokeLinejoin="round">
          <path
            d="M468 330 C540 320 606 250 612 150 C588 162 574 166 560 164 C558 142 552 128 540 112 C500 170 456 210 440 270 Z"
            fill={WHITE}
          />
          <path
            d="M612 150 C588 162 574 166 560 164 C558 142 552 128 540 112 C526 134 510 152 496 170 C520 196 560 220 592 232 C604 208 611 180 612 150 Z"
            fill={INK}
          />
        </g>
        <Body />
        <g className="mags-rest">
          <path
            d="M112 318 C74 366 76 448 116 506 C158 482 186 424 180 352 C172 326 146 310 112 318 Z"
            fill={WHITE}
            stroke={INK}
            strokeWidth="14"
            strokeLinejoin="round"
          />
          <path
            d="M84 420 C86 454 98 484 116 506 C140 492 158 468 169 440 C142 440 112 434 84 420 Z"
            fill={INK}
          />
        </g>
        <Lanyard />
        <Face />
      </g>
    </g>
  );
}

/** Same bird, wings open, feet tucked and tail fanned out behind her. */
function Flying() {
  return (
    <g className="mags-figure">
      <g transform="rotate(-10 302 340)">
        <path
          className="mags-tail"
          d="M236 560 L206 676 L256 656 L302 690 L348 656 L398 676 L368 560 Z"
          fill={INK}
          stroke={INK}
          strokeWidth="18"
          strokeLinejoin="round"
        />
        <g
          className="mags-legs"
          fill="none"
          stroke={INK}
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M206 560 L176 610 M176 610 L142 606 M176 610 L160 636 M176 610 L190 638" />
          <path d="M398 560 L428 610 M428 610 L462 606 M428 610 L444 636 M428 610 L414 638" />
        </g>
        <SpreadWing />
        <g transform="translate(604 0) scale(-1 1)">
          <SpreadWing />
        </g>
        <Body />
        <Lanyard />
        <Face />
      </g>
    </g>
  );
}

function SpreadWing() {
  return (
    <g className="mags-spread" stroke={INK} strokeWidth="16" strokeLinejoin="round">
      <path
        d="M440 236 C520 196 610 120 690 62 C730 34 784 20 838 22 C834 56 822 82 802 102 C822 104 836 108 850 116 C836 148 812 170 782 182 C798 188 810 196 820 208 C792 236 756 248 722 250 C730 260 736 270 738 284 C668 332 570 372 470 384 Z"
        fill={WHITE}
      />
      <path
        d="M690 62 C730 34 784 20 838 22 C834 56 822 82 802 102 C822 104 836 108 850 116 C836 148 812 170 782 182 C798 188 810 196 820 208 C792 236 756 248 722 250 C730 260 736 270 738 284 C716 299 690 314 662 327 C690 240 700 150 650 92 C664 82 677 72 690 62 Z"
        fill={INK}
      />
    </g>
  );
}

function Body() {
  return (
    <g className="mags-body" fill={INK}>
      <path
        d="M270 74 C258 48 262 30 276 14 C286 34 296 40 306 42 C312 26 322 18 338 12 C340 36 340 52 334 74 Z"
        stroke={INK}
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path d="M302 62 C424 62 506 160 506 320 C506 490 424 596 302 596 C180 596 98 490 98 320 C98 160 180 62 302 62 Z" />
    </g>
  );
}

function Lanyard() {
  return (
    <g className="mags-lanyard">
      <path
        d="M188 352 L302 462 L416 352"
        fill="none"
        stroke={YELLOW}
        strokeWidth="20"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="256" y="456" width="92" height="106" rx="16" fill={YELLOW} />
      <g fill={WHITE} stroke={INK} strokeWidth="8">
        <circle cx="285" cy="502" r="15" />
        <circle cx="319" cy="502" r="15" />
      </g>
      <g fill={INK}>
        <circle cx="287" cy="504" r="6" />
        <circle cx="317" cy="504" r="6" />
        <path d="M295 517 L309 517 L302 532 Z" />
      </g>
    </g>
  );
}

function Face() {
  return (
    <g className="mags-face">
      <g className="mags-eyes">
        <g fill={WHITE}>
          <circle cx="226" cy="222" r="74" />
          <circle cx="378" cy="222" r="74" />
        </g>
        <g className="mags-pupils">
          <g className="mags-pupil" data-side="left">
            <circle cx="242" cy="230" r="42" fill={INK} />
            <circle cx="255" cy="221" r="11" fill={WHITE} />
          </g>
          <g className="mags-pupil" data-side="right">
            <circle cx="362" cy="230" r="42" fill={INK} />
            <circle cx="375" cy="221" r="11" fill={WHITE} />
          </g>
        </g>
        <path
          className="mags-lid"
          d="M309 190 A76 76 0 0 1 447 190 Z"
          fill={INK}
        />
      </g>
      <path
        className="mags-beak"
        d="M264 288 L340 288 L302 376 Z"
        fill={SKY}
        stroke={SKY}
        strokeWidth="16"
        strokeLinejoin="round"
      />
    </g>
  );
}
