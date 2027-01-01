/**
 * The front of a classroom, missing its teacher. Drawn in an 820 x 640 space
 * that the flight path in `hero-flight.ts` shares.
 */
export function Classroom({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 820 640"
      className={className}
      stroke="#15161A"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Whiteboard />
      <Chair />
      <Desk />
    </svg>
  );
}

function Whiteboard() {
  return (
    <g>
      <rect x="30" y="58" width="478" height="262" rx="20" fill="#FFFFFF" />
      <rect x="62" y="311" width="414" height="18" rx="9" fill="#FFFFFF" />
      <rect x="92" y="300" width="56" height="12" rx="6" fill="#FF7F9F" />
      <rect x="160" y="300" width="56" height="12" rx="6" fill="#CFEAFF" />
      <g fill="#15161A" stroke="none" style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}>
        <text x="62" y="122" fontSize="43" letterSpacing="-1.2">
          Year 12 Physics
        </text>
        <text x="62" y="164" fontSize="28" style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}>
          Period 3
        </text>
        <text x="62" y="252" fontSize="28" style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}>
          Teacher:
        </text>
        <text x="176" y="252" fontSize="34" letterSpacing="-0.8">
          away
        </text>
      </g>
      <path d="M176 264 C200 273 232 274 262 262" fill="none" stroke="#FF7F9F" strokeWidth="8" />
      {/* Somebody started a projectile motion sketch and never came back. */}
      <g fill="none">
        <path d="M316 168 H366 M330 168 V272 M316 272 H470" />
        <path d="M380 158 C424 160 448 204 456 254" strokeDasharray="1 15" strokeWidth="7" />
        <circle cx="366" cy="155" r="10" fill="#FFD21F" />
      </g>
    </g>
  );
}

function Chair() {
  return (
    <g className="hero-chair">
      <g fill="none" strokeWidth="13">
        <path d="M672 590 L592 620 M672 590 L752 620 M672 590 L636 626 M672 590 L710 626" />
      </g>
      <g fill="#15161A" stroke="none">
        <circle cx="592" cy="626" r="12" />
        <circle cx="752" cy="626" r="12" />
        <circle cx="636" cy="628" r="12" />
        <circle cx="710" cy="628" r="12" />
      </g>
      <rect x="660" y="528" width="24" height="64" fill="#FFFFFF" />
      <path d="M660 462 H684 V502 H660 Z" fill="#15161A" />
      <rect x="590" y="332" width="164" height="140" rx="34" fill="#FF7F9F" />
      <path d="M616 436 C650 448 694 448 728 436" fill="none" />
      <rect x="574" y="496" width="196" height="40" rx="20" fill="#FF7F9F" />
      <path d="M580 500 V446 H560 M764 500 V446 H784" fill="none" strokeWidth="11" />
    </g>
  );
}

function Desk() {
  return (
    <g>
      <rect x="62" y="520" width="428" height="82" fill="#FFFFFF" />
      <path d="M36 520 H78 V640 H36 Z M474 520 H516 V640 H474 Z" fill="#CFEAFF" />
      <path d="M52 446 H496 L540 496 H8 Z" fill="#CFEAFF" />
      <rect x="6" y="496" width="536" height="28" rx="8" fill="#CFEAFF" />

      {/* Books nobody has opened */}
      <g>
        <rect x="76" y="444" width="118" height="24" rx="5" fill="#FF7F9F" />
        <rect x="86" y="420" width="112" height="24" rx="5" fill="#FFFFFF" />
        <rect x="74" y="396" width="106" height="24" rx="5" fill="#FFD21F" />
        <path d="M98 444 V468 M108 420 V444 M96 396 V420" />
      </g>

      {/* Coffee, still hot */}
      <g>
        <path d="M452 424 H470 C486 424 486 452 468 452 H452" fill="none" />
        <path d="M404 410 H454 V452 C454 464 446 470 436 470 H422 C412 470 404 464 404 452 Z" fill="#FFFFFF" />
        <path d="M404 428 H454" stroke="#15161A" />
      </g>

      {/* The lesson, once it lands */}
      <g className="hero-flat-sheet">
        <path d="M252 454 H354 L372 488 H236 Z" fill="#FFFFFF" />
        <path d="M268 464 C286 471 306 471 322 463" fill="none" stroke="#FFD21F" strokeWidth="6" />
        <path d="M262 478 H344" fill="none" strokeWidth="4" />
      </g>
    </g>
  );
}

/** The sheet on its way down, facing us. */
export function FallingSheet({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 150"
      className={className}
      stroke="#15161A"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      overflow="visible"
    >
      <path d="M3 3 H117 V147 H3 Z" fill="#FFFFFF" />
      <path d="M24 34 C44 46 70 46 94 28" fill="none" stroke="#FFD21F" strokeWidth="12" />
      <path d="M24 72 H96 M24 94 H96 M24 116 H70" fill="none" strokeWidth="5" />
    </svg>
  );
}
