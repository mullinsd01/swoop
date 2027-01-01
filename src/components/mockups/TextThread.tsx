import { LogoMark } from "@/components/brand/Logo";
import { ExampleTag } from "@/components/ui";

/** The teacher's whole day of involvement. */
export function TextThread() {
  return (
    <div
      role="img"
      aria-label="Example text thread. At 6:42 am the teacher writes: Away today, Year 12 Physics, period 3. Swoop replies: On it. Rest up. At 12:04 pm the Flyby arrives: 24 of 28 finished, question 2 needs another look."
      className="outline-thick mx-auto w-full max-w-[23.5rem] rounded-[2.75rem] bg-feather p-3"
    >
      <div className="flex items-center gap-3 px-3 pt-2 pb-3">
        <LogoMark className="size-10 rounded-[0.7rem]" />
        <span className="mr-auto font-display text-xl font-extrabold tracking-tight">Swoop</span>
        <ExampleTag />
      </div>
      <div className="space-y-2.5 rounded-[1.9rem] bg-sky p-3.5 pb-5">
        <Time>6:42 am</Time>
        <p className="ml-auto w-[86%] rounded-[1.25rem] rounded-br-md bg-magpie px-4 py-3 leading-snug font-medium text-feather">
          Away today, Year&nbsp;12&nbsp;Physics, period&nbsp;3.
        </p>
        <p className="w-fit rounded-[1.25rem] rounded-bl-md bg-swoop px-4 py-3 leading-snug font-semibold">
          On it. Rest up.
        </p>
        <p className="flex items-center gap-3 py-3 text-sm font-semibold before:h-0 before:flex-1 before:border-t-[3px] before:border-dotted before:border-magpie after:h-0 after:flex-1 after:border-t-[3px] after:border-dotted after:border-magpie">
          You, asleep
        </p>
        <Time>12:04 pm</Time>
        <div className="w-[92%] rounded-[1.25rem] rounded-bl-md bg-feather p-4">
          <p className="font-semibold">Flyby: Year 12 Physics</p>
          <p className="mt-1 font-display text-[1.75rem] leading-none font-extrabold tracking-tight">
            24 of 28 finished
          </p>
          <p className="mt-3 rounded-xl bg-galah px-3 py-2 text-[0.9375rem] leading-snug font-semibold">
            Question 2 needs another look
          </p>
          <p className="mt-3 text-[0.9375rem] font-medium">One-minute read</p>
        </div>
      </div>
    </div>
  );
}

function Time({ children }: { children: string }) {
  return <p className="text-center text-sm font-medium">{children}</p>;
}
