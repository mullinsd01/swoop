import { SWOOP_BAR, SwoopBarStops } from "@/components/brand/SwoopBar";

export function LessonProgress({ done, total }: { done: number; total: number }) {
  return (
    <div
      role="progressbar"
      aria-label="Lesson progress"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      aria-valuetext={`${done} of ${total} questions done`}
    >
      <svg
        aria-hidden
        viewBox={SWOOP_BAR.viewBox}
        className="lesson-progress block w-full"
        fill="none"
        strokeLinecap="round"
      >
        <path d={SWOOP_BAR.d} stroke="#15161A" strokeWidth="38" />
        <path d={SWOOP_BAR.d} stroke="#FFFFFF" strokeWidth="24" />
        {/* The gap is longer than the path, so the dash never starts a second time. */}
        <path
          d={SWOOP_BAR.d}
          pathLength={1}
          className="lesson-progress-fill"
          stroke="#FFD21F"
          strokeWidth="24"
          strokeDasharray={`${done / total} 2`}
          opacity={done > 0 ? 1 : 0}
        />
        <SwoopBarStops count={total} done={done} />
      </svg>
    </div>
  );
}
