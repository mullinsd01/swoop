type LogoProps = {
  /** `light` sits on yellow, sky or white. `black` is the version for black. */
  tone?: "light" | "black";
  className?: string;
};

/**
 * Where each version's eyes are, in the units of its own artwork. `EyesFollow`
 * uses this to keep the pupils inside the eyes.
 */
export const logoEyes = {
  light: {
    centres: [[500, 120], [700, 120]],
    pupils: [[510, 130], [690, 130]],
    reach: 19,
  },
  black: {
    centres: [[498, 120], [702, 120]],
    pupils: [[516, 134], [684, 134]],
    reach: 40,
  },
} as const;

/** Pupils sit in their own groups and are nudged with CSS variables. */
function Pupil({
  side,
  cx,
  cy,
  r,
  glint,
}: {
  side: "left" | "right";
  cx: number;
  cy: number;
  r: number;
  glint: readonly [x: number, y: number, r: number];
}) {
  return (
    <g
      data-pupil={side}
      style={{
        transform: `translate(var(--look-${side}-x, 0px), var(--look-${side}-y, 0px))`,
      }}
    >
      <circle cx={cx} cy={cy} r={r} fill="#15161A" />
      <circle cx={glint[0]} cy={glint[1]} r={glint[2]} fill="#FFFFFF" />
    </g>
  );
}

export function Logo({ tone = "light", className }: LogoProps) {
  const onBlack = tone === "black";

  return (
    <svg
      role="img"
      aria-label="swoop"
      viewBox="0 0 1030 316"
      className={className}
    >
      <g
        fill="none"
        stroke={onBlack ? "#FFFFFF" : "#15161A"}
        strokeWidth="44"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M126 72 C116 50 96 40 74 40 C44 40 24 56 24 80 C24 134 130 106 130 160 C130 184 108 200 76 200 C50 200 30 188 22 166" />
        <path d="M194 40 L232 200 L280 64 L328 200 L366 40" />
        <path d="M844 40 L844 290" />
        <circle cx="924" cy="120" r="80" />
      </g>
      {onBlack ? (
        <>
          <path
            d="M574 192 L626 192 L600 248 Z"
            fill="#FFD21F"
            stroke="#FFD21F"
            strokeWidth="16"
            strokeLinejoin="round"
          />
          <g fill="#FFFFFF">
            <circle cx="498" cy="120" r="100" />
            <circle cx="702" cy="120" r="100" />
          </g>
          <Pupil side="left" cx={516} cy={134} r={52} glint={[532, 118, 13]} />
          <Pupil side="right" cx={684} cy={134} r={52} glint={[700, 118, 13]} />
          <path
            data-part="eyelid"
            d="M603 10 L810 10 L810 74 L603 74 Z"
            fill="#15161A"
          />
        </>
      ) : (
        <Eyes />
      )}
    </svg>
  );
}

/** The eyes and beak on their own: shared by the main logo and the app icon. */
function Eyes() {
  return (
    <>
      <path
        data-part="beak"
        d="M584 150 L616 150 L626 186 L600 244 L574 186 Z"
        fill="#15161A"
        stroke="#15161A"
        strokeWidth="16"
        strokeLinejoin="round"
      />
      <g fill="#FFFFFF" stroke="#15161A" strokeWidth="44">
        <circle cx="500" cy="120" r="80" />
        <circle cx="700" cy="120" r="80" />
      </g>
      <Pupil side="left" cx={510} cy={130} r={36} glint={[521, 119, 9]} />
      <Pupil side="right" cx={690} cy={130} r={36} glint={[701, 119, 9]} />
      <path
        data-part="eyelid"
        d="M642 98 A62 62 0 0 1 758 98 Z"
        fill="#15161A"
      />
    </>
  );
}

/** Just the eyes on a yellow rounded square. Favicon, app icon and stickers. */
export function LogoMark({
  square = false,
  className,
}: {
  square?: boolean;
  className?: string;
}) {
  return (
    <svg aria-hidden viewBox="0 0 512 512" className={className}>
      <rect width="512" height="512" rx={square ? 0 : 116} fill="#FFD21F" />
      <svg x="44" y="126" width="424" height="260" viewBox="388 8 424 260">
        <Eyes />
      </svg>
    </svg>
  );
}
