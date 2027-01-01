import type { RefObject } from "react";
import { Seats } from "@/components/mockups/StepVisuals";
import { Button, ButtonLink, ExampleTag } from "@/components/ui";
import { pilotCta } from "@/config";
import { buildFlyby, questions, type Attempt } from "@/lib/lesson";

/**
 * The one-page summary. The left half is built from what the visitor just did,
 * the right half is sample data and says so.
 */
export function Flyby({
  attempts,
  headingRef,
  onResume,
  onRestart,
}: {
  attempts: readonly Attempt[];
  headingRef: RefObject<HTMLHeadingElement | null>;
  onResume: () => void;
  onRestart: () => void;
}) {
  const flyby = buildFlyby(attempts);
  const revisit = flyby.revisit === null ? null : questions[flyby.revisit];

  return (
    <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="p-5 sm:p-8">
        <p className="font-semibold">Year 12 Physics, projectile motion</p>
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="mt-1 text-title outline-none"
        >
          Your Flyby
        </h3>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <Score
            value={flyby.finished ? "Finished" : "Not finished"}
            detail={`${flyby.done} of ${flyby.total} questions done`}
            win={flyby.finished}
          />
          {flyby.firstGo > 0 ? (
            <Score value={`${flyby.firstGo} of ${flyby.total}`} detail="right first go" win />
          ) : (
            <Score
              value={flyby.finished ? "Got there" : "None yet"}
              detail={
                flyby.finished
                  ? `None first go, all ${flyby.total} in the end`
                  : "right first go"
              }
              win={flyby.finished}
            />
          )}
        </div>

        <ol className="mt-5">
          {questions.map((question, index) => (
            <li
              key={question.topic}
              className="flex min-h-12 items-center gap-3 border-b-[3px] border-magpie py-2 last:border-b-0"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full border-[3px] border-magpie font-display text-base font-extrabold">
                {index + 1}
              </span>
              <span className="mr-auto leading-tight font-semibold">{question.topic}</span>
              <span
                className={`rounded-full px-3 py-1 text-[0.9375rem] leading-tight font-bold ${
                  attempts[index].solved
                    ? attempts[index].tried.length === 0
                      ? "bg-swoop"
                      : "bg-sky"
                    : "bg-galah"
                }`}
              >
                {flyby.results[index]}
              </span>
            </li>
          ))}
        </ol>

        <div className={`mt-4 rounded-2xl px-4 py-3.5 ${revisit ? "bg-galah" : "bg-swoop"}`}>
          {revisit && flyby.revisit !== null ? (
            <p>
              <strong className="font-bold">
                Worth another look: question {flyby.revisit + 1}.
              </strong>{" "}
              {attempts[flyby.revisit].solved
                ? revisit.explanation
                : `${revisit.topic}.`}
            </p>
          ) : (
            <p>
              <strong className="font-bold">Nothing to revisit.</strong> Every
              question, first go.
            </p>
          )}
        </div>

        <div className="flyby-actions mt-6 flex flex-wrap gap-3">
          {!flyby.finished && <Button onClick={onResume}>Keep going</Button>}
          <Button tone="white" onClick={onRestart}>
            Play again
          </Button>
          <ButtonLink href={pilotCta.href} tone={flyby.finished ? "yellow" : "white"}>
            {pilotCta.label}
          </ButtonLink>
        </div>
      </div>

      <div className="border-t-4 border-magpie bg-sky p-5 sm:p-8 lg:border-t-0 lg:border-l-4">
        <ExampleTag>Example class</ExampleTag>
        <h3 className="mt-4 flex items-baseline gap-3 font-sans">
          <span className="font-display text-[clamp(3.5rem,6vw,5rem)] leading-[0.85] font-extrabold tracking-tighter">
            24
          </span>
          <span className="text-lead leading-tight font-semibold">of 28 finished</span>
        </h3>
        <Seats finished={24} total={28} className="mt-5" />

        <h4 className="mt-7 text-heading">Question 2 needs another look</h4>
        <p className="mt-1">How long the faster ball is in the air.</p>

        <div className="outline-thick mt-6 rounded-[1.5rem] bg-feather p-5">
          <h4 className="text-heading">2-minute opener for next lesson</h4>
          <p className="mt-2">
            Flick two coins off a desk at the same moment, one gently and one
            hard. Everyone listens. One clink or two? Then ask why.
          </p>
        </div>
      </div>
    </div>
  );
}

function Score({ value, detail, win }: { value: string; detail: string; win: boolean }) {
  return (
    <p
      className={`outline-thick rounded-[1.25rem] px-4 py-3 leading-tight font-semibold ${
        win ? "bg-swoop" : "bg-feather"
      }`}
    >
      <span className="block font-display text-[clamp(1.375rem,2.4vw,2rem)] leading-[1.05] font-extrabold tracking-tight">
        {value}
      </span>
      <span className="mt-1 block text-[0.9375rem]">{detail}</span>
    </p>
  );
}
