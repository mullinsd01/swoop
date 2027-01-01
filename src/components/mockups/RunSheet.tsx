import { ExampleTag } from "@/components/ui";

const plan = [
  { time: "11:10", what: "Settle in. Put the class code up." },
  { time: "11:15", what: "Chunk 1: which lands first?" },
  { time: "11:27", what: "Chunk 2: time in the air", now: true },
  { time: "11:39", what: "Chunk 3: how far it goes" },
  { time: "11:50", what: "Exit quiz, laptops closed" },
  { time: "12:00", what: "Bell. You’re done." },
];

const stuck = new Set([5, 12, 19]);
const done = new Set([1, 2, 4, 8, 9, 11, 14, 15, 17, 18, 22, 23, 26, 27]);

const colours = { Done: "bg-swoop", Working: "bg-feather", Stuck: "bg-galah" };

function colourOf(seat: number) {
  if (stuck.has(seat)) return colours.Stuck;
  return done.has(seat) ? colours.Done : colours.Working;
}

/** What the casual has in front of them: what's next, and who needs a hand. */
export function RunSheet() {
  return (
    <div
      role="img"
      aria-label="Example run sheet for a casual. Six timed steps from 11:10 to the bell at 12:00, with chunk 2 marked as happening now. Beside it, a seating plan of 28 numbered seats shows 14 done, 11 working, and seats 5, 12 and 19 stuck, with a question to ask them."
      className="outline-thick overflow-clip rounded-panel bg-feather"
    >
      <div className="flex items-center justify-between gap-x-3 border-b-4 border-magpie px-5 py-4 sm:px-6">
        <p className="font-display text-[1.0625rem] font-extrabold tracking-tight sm:text-xl">
          Year 12 Physics, period 3
        </p>
        <ExampleTag />
      </div>

      <div className="grid sm:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="flex flex-col p-5 sm:p-6">
          <p className="font-bold">Run sheet</p>
          <ol className="mt-3 flex flex-1 flex-col justify-between gap-1">
            {plan.map((step) => (
              <li
                key={step.time}
                className={`-mx-2 flex items-baseline gap-3 rounded-xl px-2 py-1.5 leading-snug ${
                  step.now ? "bg-swoop font-bold" : "font-medium"
                }`}
              >
                <span className="w-11 shrink-0 tabular-nums">{step.time}</span>
                <span className="mr-auto">{step.what}</span>
                {step.now && (
                  <span className="self-center rounded-full bg-magpie px-2.5 py-0.5 text-sm text-swoop">
                    Now
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="border-t-4 border-magpie p-5 sm:border-t-0 sm:border-l-4 sm:p-6">
          <p className="font-bold">Who’s stuck</p>
          <div className="mt-3 grid grid-cols-7 gap-1.5">
            {Array.from({ length: 28 }, (_, index) => {
              const seat = index + 1;
              return (
                <span
                  key={seat}
                  className={`grid aspect-square place-items-center rounded-lg border-[3px] border-magpie text-sm leading-none font-bold tabular-nums ${colourOf(seat)}`}
                >
                  {seat}
                </span>
              );
            })}
          </div>
          <ul className="mt-3 flex flex-wrap justify-between gap-x-2 gap-y-1 max-w-64 text-[0.9375rem] leading-tight font-medium">
            {Object.entries(colours).map(([meaning, colour]) => (
              <li key={meaning} className="flex items-center gap-1.5">
                <span className={`size-4 rounded-[5px] border-2 border-magpie ${colour}`} />
                {meaning}
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-2xl bg-galah px-4 py-3 leading-snug font-medium">
            <strong className="block font-bold">Seats 5, 12 and 19</strong>
            Ask: “Has the table changed height?”
          </p>
        </div>
      </div>
    </div>
  );
}
