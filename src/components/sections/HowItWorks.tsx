import type { ReactNode } from "react";
import { Underline } from "@/components/brand/Underline";
import {
  ChunkInProgress,
  LessonPack,
  MiniFlyby,
  TextMessage,
} from "@/components/mockups/StepVisuals";
import { FlightPath } from "./FlightPath";

const steps: { title: string; body: ReactNode; visual: ReactNode }[] = [
  {
    title: "Send one text.",
    body: "The class and the period. That’s the whole job. Go back to bed.",
    visual: <TextMessage />,
  },
  {
    title: "The lesson’s ready.",
    body: "Built from your school’s own program, so it’s the lesson you’d want them to have.",
    visual: <LessonPack />,
  },
  {
    title: "The class gets stuck in.",
    body: (
      <>
        Short chunks, hints and an exit quiz. And for the casual:{" "}
        <strong className="font-bold">“Never taught physics? You’re sorted.”</strong>
      </>
    ),
    visual: <ChunkInProgress />,
  },
  {
    title: "The Flyby lands.",
    body: "A one-page summary. See who finished and what needs another go.",
    visual: <MiniFlyby />,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="overflow-clip bg-sky"
    >
      <FlightPath>
        <div className="container-page relative pt-(--section-space) pb-28 lg:pb-40">
          <h2 id="how-title" className="text-mega">
            <span className="block">
              How a <Underline color="var(--feather)">Swoop</Underline>{" "}
            </span>
            works
          </h2>
          <p className="mt-6 max-w-[40ch] text-lead font-medium">
            One text before school, one page after the bell. Here’s how a pilot
            will run.
          </p>

          <ol className="mt-28 space-y-20 lg:mt-20 lg:space-y-48">
            {steps.map((step, index) => (
              <Step key={step.title} number={index + 1} {...step} />
            ))}
          </ol>
        </div>
      </FlightPath>
    </section>
  );
}

function Step({
  number,
  title,
  body,
  visual,
}: {
  number: number;
  title: string;
  body: ReactNode;
  visual: ReactNode;
}) {
  const markerOnRight = number % 2 === 1;

  return (
    <li
      className={`grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 gap-y-8 lg:items-center lg:gap-x-12 ${
        markerOnRight
          ? "lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)]"
          : "lg:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,4fr)]"
      }`}
    >
      <span
        data-stop
        aria-hidden
        className={`outline-thick relative z-10 row-span-2 grid size-14 place-items-center self-start rounded-full bg-swoop font-display text-2xl font-extrabold lg:row-span-1 lg:size-24 lg:justify-self-center lg:self-center lg:text-5xl ${
          markerOnRight ? "lg:order-3" : "lg:order-1"
        }`}
      >
        {number}
      </span>
      <div className={markerOnRight ? "lg:order-1" : "lg:order-3"}>
        <h3 className="text-title lg:text-[clamp(2.5rem,3.9vw,3.125rem)]">{title}</h3>
        <p className="mt-4 max-w-[32ch] text-lead font-medium">{body}</p>
      </div>
      <div className="lg:order-2">{visual}</div>
    </li>
  );
}
