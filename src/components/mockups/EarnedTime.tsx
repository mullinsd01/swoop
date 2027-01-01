import { SwoopBar } from "@/components/brand/SwoopBar";
import { ExampleTag } from "@/components/ui";

const choices = ["Other homework", "Read something", "One harder question"];

/** What a student sees when they finish before the bell. */
export function EarnedTime() {
  return (
    <div
      role="img"
      aria-label="Example student screen. All three chunks and the exit quiz are done with 12 minutes to spare. It offers the time back: other homework, read something, or one harder question."
      className="mx-auto w-full max-w-[33rem] rounded-panel bg-swoop p-5 text-magpie sm:p-8"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">Seat 14, all done</p>
        <ExampleTag />
      </div>
      <SwoopBar value={1} stops={3} fill="#FFFFFF" className="my-4" />
      <p className="font-display text-[clamp(4rem,9vw,7rem)] leading-[0.85] font-extrabold tracking-tighter">
        12 min
      </p>
      <p className="mt-3 font-display text-heading font-extrabold">
        until the bell. It’s yours.
      </p>
      <ul className="mt-6 grid gap-2.5">
        {choices.map((choice, index) => (
          <li
            key={choice}
            className={`outline-chunky flex min-h-12 items-center rounded-2xl px-4 font-semibold ${
              index === 0 ? "bg-sky" : "bg-feather"
            }`}
          >
            {choice}
          </li>
        ))}
      </ul>
    </div>
  );
}
