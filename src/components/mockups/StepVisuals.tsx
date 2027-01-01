import { LogoMark } from "@/components/brand/Logo";
import { SwoopBar } from "@/components/brand/SwoopBar";
import { ExampleTag } from "@/components/ui";

/** Step 1: the only thing the teacher has to do. */
export function TextMessage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <ExampleTag />
        <span className="text-sm font-semibold">6:42 am</span>
      </div>
      <p className="outline-thick rounded-[2rem] rounded-br-md bg-feather px-5 py-5 font-display text-[clamp(1.375rem,2.5vw,2.125rem)] leading-[1.12] font-bold tracking-tight sm:px-7 sm:py-6">
        Away today, Year&nbsp;12&nbsp;Physics, period&nbsp;3.
      </p>
      <div className="flex items-end gap-3 self-start">
        <LogoMark className="size-11 shrink-0 rounded-[0.7rem] outline-[3px] outline-magpie" />
        <p className="outline-thick rounded-[1.75rem] rounded-bl-md bg-swoop px-5 py-3 text-lg font-semibold">
          On it. Rest up.
        </p>
      </div>
    </div>
  );
}

const contents = ["Three short chunks", "Hints for each one", "An exit quiz"];

/** Step 2: a lesson that came from the faculty's own program. */
export function LessonPack() {
  return (
    <div className="relative mx-auto max-w-[25rem] py-4">
      <div aria-hidden className="outline-thick absolute inset-x-2 inset-y-6 rotate-[7deg] rounded-[1.5rem] bg-swoop" />
      <div aria-hidden className="outline-thick absolute inset-x-1 inset-y-5 -rotate-[4deg] rounded-[1.5rem] bg-feather" />
      <div className="outline-thick relative rounded-[1.5rem] bg-feather p-5 sm:p-7">
        <ExampleTag />
        <p className="mt-4 font-semibold">Year 12 Physics, period 3</p>
        <p className="font-display text-[clamp(1.75rem,3vw,2.375rem)] leading-[1.02] font-extrabold tracking-tight">
          Projectile motion
        </p>
        <ul className="mt-5 space-y-2 font-medium">
          {contents.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <Tick />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 border-t-[3px] border-magpie pt-4 text-[0.9375rem] leading-snug font-semibold">
          From your program: Module&nbsp;5, Advanced Mechanics
        </p>
      </div>
    </div>
  );
}

/** Step 3: what a student sees halfway through. */
export function ChunkInProgress() {
  return (
    <div className="relative">
      <div className="outline-thick rounded-card bg-feather p-5 pb-9 sm:p-7 sm:pb-11">
        <div className="flex items-center justify-between gap-3">
          <p className="font-semibold">Chunk 2 of 3</p>
          <ExampleTag />
        </div>
        <SwoopBar value={0.5} stops={3} className="my-3" />
        <p className="font-display text-[clamp(1.25rem,2vw,1.625rem)] leading-[1.12] font-bold tracking-tight">
          Launch the ball twice as fast. How long is it in the air?
        </p>
      </div>
      <p className="outline-thick relative -mt-5 ml-auto w-[88%] rounded-[1.5rem] rounded-tr-md bg-galah px-5 py-3.5 font-semibold sm:w-[76%]">
        Hint: has the table changed height?
      </p>
    </div>
  );
}

/** Step 4: one page, one minute. */
export function MiniFlyby() {
  return (
    <div className="outline-thick mx-auto max-w-[27rem] rotate-[1.5deg] rounded-card bg-feather">
      <div className="flex items-center justify-between gap-3 border-b-4 border-magpie px-5 py-4 sm:px-7">
        <p className="font-display text-2xl font-extrabold tracking-tight">Flyby</p>
        <ExampleTag>Example class</ExampleTag>
      </div>
      <div className="px-5 py-5 sm:px-7 sm:py-6">
        <p className="flex items-baseline gap-3">
          <span className="font-display text-[clamp(3.25rem,6vw,4.75rem)] leading-[0.85] font-extrabold tracking-tighter">
            24
          </span>
          <span className="text-lg leading-tight font-semibold">of 28 finished</span>
        </p>
        <Seats finished={24} total={28} className="mt-5" />
        <p className="mt-5 rounded-2xl bg-galah px-4 py-3 font-semibold">
          Needs another go: question 2
        </p>
      </div>
    </div>
  );
}

/** One mark per student. No names, which is also how pilots are designed. */
export function Seats({
  finished,
  total,
  className = "",
}: {
  finished: number;
  total: number;
  className?: string;
}) {
  return (
    <div aria-hidden className={`grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1 sm:gap-1.5 ${className}`}>
      {Array.from({ length: total }, (_, seat) => (
        <span
          key={seat}
          className={`aspect-square rounded-[5px] border-2 border-magpie sm:border-[3px] ${
            seat < finished ? "bg-swoop" : "bg-feather"
          }`}
        />
      ))}
    </div>
  );
}

export function Tick({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`size-6 shrink-0 ${className}`}>
      <circle cx="12" cy="12" r="10.5" fill="#FFD21F" stroke="#15161A" strokeWidth="2.5" />
      <path d="M7 12.4 C8.6 13.4 9.8 14.6 10.7 16.2 C12.2 12.6 14.2 10 17 8" fill="none" stroke="#15161A" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
