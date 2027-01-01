"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { Mags, type Mood } from "@/components/brand/Mags";
import { Button } from "@/components/ui";
import {
  freshLesson,
  lessonReducer,
  questions,
  type Attempt,
  type LessonAction,
  type LessonState,
} from "@/lib/lesson";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Flyby } from "./Flyby";
import { LessonProgress } from "./LessonProgress";
import { Stage } from "./Stage";

/** Half a flip: the card turns edge-on, swaps sides, then springs flat again. */
const HALF_FLIP = 170;

function moodFor({ view, feedback, attempts }: LessonState): Mood {
  if (view === "flyby") {
    return attempts.every((attempt) => attempt.solved) ? "cheer" : "wave";
  }
  if (feedback === "right") return "nod";
  return feedback === "none" ? "idle" : "think";
}

export function Lesson() {
  const [state, dispatch] = useReducer(lessonReducer, freshLesson);
  const [turning, setTurning] = useState(false);
  const stillDiagrams = useReducedMotion();

  // The frame, not the card: a card that's mid-flip reports the wrong size.
  const frame = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const flip = useRef<ReturnType<typeof setTimeout>>(undefined);
  const moveFocus = useRef(false);

  const { view, step, feedback, attempts } = state;
  const done = attempts.filter((attempt) => attempt.solved).length;

  // After moving on, pick up at the new heading instead of losing your place.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    heading.current?.focus({ preventScroll: true });

    const box = frame.current?.getBoundingClientRect();
    if (box && (box.top < 80 || box.bottom > window.innerHeight)) {
      frame.current?.scrollIntoView({ block: "start" });
    }
  });

  useEffect(() => () => clearTimeout(flip.current), []);

  function moveOn(action: LessonAction, flips: boolean) {
    const go = () => {
      moveFocus.current = true;
      setTurning(false);
      dispatch(action);
    };
    if (!flips || stillDiagrams) return go();
    setTurning(true);
    clearTimeout(flip.current);
    flip.current = setTimeout(go, HALF_FLIP);
  }

  const isLast = step === questions.length - 1;

  return (
    <div className="lesson mt-8 grid grid-cols-[minmax(0,1fr)_auto] xl:grid-cols-[minmax(0,1fr)_11.5rem] xl:gap-x-8">
      <div ref={frame} className="lesson-flip col-span-2 xl:col-span-1">
        <div
          key={view}
          data-turning={turning}
          data-view={view}
          className="lesson-card outline-thick relative rounded-panel bg-feather"
        >
          {view === "lesson" ? (
            <QuestionCard
              state={state}
              done={done}
              isLast={isLast}
              headingRef={heading}
              still={stillDiagrams}
              onChoose={(option) => dispatch({ type: "choose", option })}
              onHint={() => dispatch({ type: "hint" })}
              onNext={() => moveOn({ type: "next" }, isLast)}
            />
          ) : (
            <Flyby
              attempts={attempts}
              headingRef={heading}
              onResume={() => moveOn({ type: "resume" }, true)}
              onRestart={() => moveOn({ type: "restart" }, true)}
            />
          )}
        </div>
      </div>

      <div className="lesson-mags w-24 justify-self-end sm:w-32 xl:col-start-2 xl:row-start-1 xl:w-auto xl:self-end">
        <Mags mood={moodFor(state)} look={feedback === "right" ? "ahead" : "left"} />
      </div>

      <div className="col-start-1 row-start-2 self-start pt-5 xl:col-span-2">
        {view === "flyby" || (feedback === "right" && isLast) ? (
          <p className="max-w-[32ch] font-medium sm:max-w-none">
            Nothing you do here is stored or sent anywhere.
          </p>
        ) : (
          <div className="flex flex-wrap items-center gap-x-2 max-sm:flex-col max-sm:items-start">
            <span className="font-medium">Bell’s gone?</span>
            <button
              type="button"
              onClick={() => moveOn({ type: "finish" }, true)}
              className="min-h-11 rounded-lg text-left font-bold whitespace-nowrap underline decoration-[3px] underline-offset-4 max-sm:-mt-1.5"
            >
              Skip to your Flyby
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function QuestionCard({
  state,
  done,
  isLast,
  headingRef,
  still,
  onChoose,
  onHint,
  onNext,
}: {
  state: LessonState;
  done: number;
  isLast: boolean;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  still: boolean;
  onChoose: (option: string) => void;
  onHint: () => void;
  onNext: () => void;
}) {
  const question = questions[state.step];
  const attempt = state.attempts[state.step];
  const [replays, setReplays] = useState(0);
  const bubble = useRef<HTMLDivElement>(null);

  // On a small screen Mags' reply can land below the fold. Nudge it into view.
  useEffect(() => {
    if (state.feedback === "none") return;
    bubble.current?.scrollIntoView({ block: "nearest" });
  }, [state.feedback, attempt]);

  return (
    <div className="lesson-sheet">
      <div className="lesson-body">
        <LessonProgress done={done} total={questions.length} />

        <div className="lesson-question">
          <p className="flex flex-wrap justify-between gap-x-4 font-semibold max-sm:text-[0.9375rem]">
            <span>{question.label}</span>
            <span className="font-medium">Ignore air resistance</span>
          </p>
          <h3
            ref={headingRef}
            tabIndex={-1}
            id="lesson-question"
            className="mt-2 font-sans font-medium outline-none"
          >
            {question.setup && (
              <span className="mb-3 block text-lead leading-snug">{question.setup}</span>
            )}{" "}
            <span className="block font-display text-[clamp(1.625rem,2.7vw,2.375rem)] leading-[1.06] font-extrabold tracking-tight">
              {question.ask}
            </span>
          </h3>
        </div>

        <Stage
          key={state.step}
          step={state.step}
          picture={question.picture}
          solved={attempt.solved}
          still={still}
          replays={replays}
        />

        <div role="group" aria-labelledby="lesson-question" className="lesson-options">
          {question.options.map((option, index) => (
            <OptionButton
              key={option.id}
              letter={"ABC"[index]}
              text={option.text}
              state={optionState(option.id, attempt, question.answer)}
              onChoose={() => onChoose(option.id)}
            />
          ))}
        </div>
      </div>

      <Bubble
        ref={bubble}
        state={state}
        attempt={attempt}
        isLast={isLast}
        onHint={onHint}
        onNext={onNext}
        onReplay={still ? undefined : () => setReplays((count) => count + 1)}
      />
    </div>
  );
}

type OptionState = "open" | "tried" | "right" | "closed";

function optionState(id: string, { tried, solved }: Attempt, answer: string): OptionState {
  if (tried.includes(id)) return "tried";
  if (!solved) return "open";
  return id === answer ? "right" : "closed";
}

/** Stays focusable after it's been used, so keyboard users don't lose their place. */
function OptionButton({
  letter,
  text,
  state,
  onChoose,
}: {
  letter: string;
  text: string;
  state: OptionState;
  onChoose: () => void;
}) {
  return (
    <button
      type="button"
      aria-disabled={state !== "open"}
      onClick={onChoose}
      data-state={state}
      className="lesson-option"
    >
      <span aria-hidden className="lesson-letter">
        {state === "right" ? <TickMark /> : letter}
      </span>
      <span className="mr-auto">{text}</span>
      {state === "tried" && <span className="text-[0.9375rem] font-medium">Tried</span>}
      {state === "right" && <span className="sr-only">Right answer</span>}
    </button>
  );
}

function Bubble({
  ref,
  state,
  attempt,
  isLast,
  onHint,
  onNext,
  onReplay,
}: {
  ref: React.Ref<HTMLDivElement>;
  state: LessonState;
  attempt: Attempt;
  isLast: boolean;
  onHint: () => void;
  onNext: () => void;
  /** Missing when the diagram is still and there's nothing to replay. */
  onReplay?: () => void;
}) {
  const { feedback } = state;
  const question = questions[state.step];
  const lastTried = question.options.find((option) => option.id === attempt.tried.at(-1));
  const hint = useRef<HTMLParagraphElement>(null);

  // Asking for the hint removes the button you pressed, so move on to the hint.
  useEffect(() => {
    if (feedback === "hint") hint.current?.focus({ preventScroll: true });
  }, [feedback]);

  return (
    <div ref={ref} className="lesson-bubble" data-feedback={feedback}>
      <BubbleTail />
      <div className="min-w-0 flex-[1_1_16rem]">
        {feedback === "none" && <p>Have a crack. Wrong answers are welcome here.</p>}
        {feedback === "hint" && (
          <p ref={hint} tabIndex={-1} className="outline-none">
            {lastTried?.hint}
          </p>
        )}
        <div role="status">
          {feedback === "wrong" && (
            <p className="text-lg font-bold">Not quite. Want a hint?</p>
          )}
          {feedback === "right" && (
            <p>
              <strong className="font-bold">Got it.</strong> {question.explanation}
            </p>
          )}
        </div>
      </div>
      {feedback === "wrong" && (
        <Button size="small" tone="white" onClick={onHint}>
          Show me a hint
        </Button>
      )}
      {feedback === "right" && (
        <div className="flex items-center gap-x-5">
          <Button size="small" tone="white" onClick={onNext}>
            {isLast ? "See your Flyby" : "Next question"}
          </Button>
          {onReplay && (
            <button
              type="button"
              onClick={onReplay}
              className="mb-[5px] min-h-11 rounded-lg font-bold underline decoration-[3px] underline-offset-4"
            >
              Replay
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/** Points out of the card and at Mags, wherever she's standing. */
function BubbleTail() {
  return (
    <>
      <svg
        aria-hidden
        viewBox="0 0 84 44"
        className="lesson-tail-right"
        fill="var(--bubble)"
        stroke="#15161A"
        strokeWidth="4"
        strokeLinejoin="round"
      >
        <path d="M2 4 C30 6 60 16 80 38 C52 40 24 38 2 32" />
      </svg>
      <svg
        aria-hidden
        viewBox="0 0 40 60"
        className="lesson-tail-down"
        fill="var(--bubble)"
        stroke="#15161A"
        strokeWidth="4"
        strokeLinejoin="round"
      >
        <path d="M4 2 C6 22 16 42 36 56 C40 36 38 18 32 2" />
      </svg>
    </>
  );
}

function TickMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 12.5 C7 14 8.6 16 9.8 18.6 C12 12.4 15 8.4 19.5 5.4" />
    </svg>
  );
}
