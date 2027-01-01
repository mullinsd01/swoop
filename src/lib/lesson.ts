/**
 * The example lesson: its questions, and everything that happens to a
 * visitor's answers. Answers only ever live in the page's memory.
 */

export type Option = {
  id: string;
  text: string;
  /** What to say if someone picks this one and it isn't the answer. */
  hint?: string;
};

export type Question = {
  label: string;
  topic: string;
  setup?: string;
  ask: string;
  options: readonly Option[];
  answer: string;
  explanation: string;
  /** What the diagram shows, before and after it plays. */
  picture: { before: string; after: string };
};

export const questions: readonly Question[] = [
  {
    label: "Question 1 of 3",
    topic: "Which lands first",
    setup:
      "Two balls leave a table at the same moment. One is dropped. The other is launched sideways.",
    ask: "Which hits the floor first?",
    options: [
      {
        id: "dropped",
        text: "The dropped one",
        hint: "The launched ball covers more ground, sure. But how far does each one have to fall?",
      },
      {
        id: "launched",
        text: "The launched one",
        hint: "It’s quicker sideways. Does that give it any extra push downwards?",
      },
      { id: "together", text: "They land together" },
    ],
    answer: "together",
    explanation:
      "Gravity pulls both down the same way. Moving sideways doesn’t change that.",
    picture: {
      before:
        "Diagram: two balls level with a table top. One is about to be dropped. The other is about to be launched sideways off the edge.",
      after:
        "Diagram: both balls are at the same height at every moment of the fall, and both hit the floor after 0.40 seconds.",
    },
  },
  {
    label: "Question 2 of 3",
    topic: "Time in the air",
    setup: "Launch the ball sideways twice as fast from the same table.",
    ask: "How long is it in the air?",
    options: [
      {
        id: "twice",
        text: "Twice as long",
        hint: "It goes further, but does it have further to fall? Check the height of the table.",
      },
      {
        id: "half",
        text: "Half as long",
        hint: "It’s faster sideways, not downwards. What decides how long a fall takes?",
      },
      { id: "same", text: "The same time" },
    ],
    answer: "same",
    explanation: "Same height, same fall time.",
    picture: {
      before:
        "Diagram: the same table. The ball is about to be launched sideways twice as fast. The first launch took 0.40 seconds to land.",
      after:
        "Diagram: the faster ball stays level with a dropped ball all the way down. Both land after 0.40 seconds, the same as the first launch.",
    },
  },
  {
    label: "Exit question, 3 of 3",
    topic: "How far it goes",
    ask: "So how far from the table does the faster ball land?",
    options: [
      {
        id: "same",
        text: "The same distance",
        hint: "Same time in the air, yes. But how much ground does it cover each second now?",
      },
      { id: "twice", text: "Twice as far" },
      {
        id: "four",
        text: "Four times as far",
        hint: "Distance is sideways speed × time. The speed doubled. Did the time change?",
      },
    ],
    answer: "twice",
    explanation:
      "Same time in the air at double the sideways speed means double the distance.",
    picture: {
      before:
        "Diagram: the first launch landed 0.6 metres from the table. The faster ball is ready to go.",
      after:
        "Diagram: both balls land at the same moment. The first lands 0.6 metres from the table and the faster one lands 1.2 metres away.",
    },
  },
];

export type Attempt = { tried: readonly string[]; solved: boolean };
export type Feedback = "none" | "wrong" | "hint" | "right";

export type LessonState = {
  view: "lesson" | "flyby";
  step: number;
  feedback: Feedback;
  attempts: readonly Attempt[];
};

export type LessonAction =
  | { type: "choose"; option: string }
  | { type: "hint" | "next" | "finish" | "resume" | "restart" };

export const freshLesson: LessonState = {
  view: "lesson",
  step: 0,
  feedback: "none",
  attempts: questions.map(() => ({ tried: [], solved: false })),
};

export function lessonReducer(state: LessonState, action: LessonAction): LessonState {
  switch (action.type) {
    case "choose": {
      const attempt = state.attempts[state.step];
      if (attempt.solved || attempt.tried.includes(action.option)) return state;

      const solved = action.option === questions[state.step].answer;
      const updated: Attempt = solved
        ? { ...attempt, solved }
        : { ...attempt, tried: [...attempt.tried, action.option] };
      return {
        ...state,
        feedback: solved ? "right" : "wrong",
        attempts: state.attempts.map((each, index) =>
          index === state.step ? updated : each,
        ),
      };
    }
    case "hint":
      return { ...state, feedback: "hint" };
    case "next":
      return state.step < questions.length - 1
        ? { ...state, step: state.step + 1, feedback: "none" }
        : { ...state, view: "flyby" };
    case "finish":
      return { ...state, view: "flyby" };
    case "resume": {
      // Back to the first thing that isn't done yet.
      const step = state.attempts.findIndex((attempt) => !attempt.solved);
      return step < 0 ? state : { ...state, view: "lesson", step, feedback: "none" };
    }
    case "restart":
      return freshLesson;
  }
}

/** Turns someone's answers into the summary a teacher would read. */
export function buildFlyby(attempts: readonly Attempt[]) {
  const done = attempts.filter((attempt) => attempt.solved).length;
  const firstGo = attempts.filter(
    (attempt) => attempt.solved && attempt.tried.length === 0,
  ).length;

  // Unfinished work comes first, then whichever question took the most goes.
  const unfinished = attempts.findIndex((attempt) => !attempt.solved);
  const mostGoes = Math.max(...attempts.map((attempt) => attempt.tried.length));
  const trickiest =
    mostGoes > 0
      ? attempts.findIndex((attempt) => attempt.tried.length === mostGoes)
      : -1;
  const revisit = unfinished >= 0 ? unfinished : trickiest;

  return {
    total: attempts.length,
    done,
    finished: done === attempts.length,
    firstGo,
    revisit: revisit < 0 ? null : revisit,
    results: attempts.map(describeAttempt),
  };
}

function describeAttempt({ tried, solved }: Attempt) {
  if (solved) return ["First go", "Second go", "Third go"][tried.length];
  return tried.length > 0 ? "Still working on it" : "Not reached yet";
}
