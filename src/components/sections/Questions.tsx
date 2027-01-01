import { site } from "@/config";

const questions = [
  {
    ask: "Does this replace casual teachers?",
    answer:
      "No. It gives them a lesson that works, so they can focus on the class.",
  },
  {
    ask: "Do students need laptops?",
    answer:
      "They’re best for the main lesson. The exit quiz can be done on paper.",
  },
  {
    ask: "Won’t students just use AI?",
    answer:
      "The exit quiz is designed to be done on paper or with laptops closed, so the teacher sees what students know themselves.",
  },
  {
    ask: "What about student privacy?",
    answer:
      "Pilots are designed to run without student names. We’ll agree on any data with your school before starting.",
  },
  {
    ask: "Is it ready now?",
    answer:
      "We’re setting up our first pilots and building it with teachers.",
  },
  {
    ask: "Who checks the lessons?",
    answer:
      "During pilots, the school’s teachers can review lessons before they’re used.",
  },
];

export function Questions() {
  return (
    <section aria-labelledby="questions-title" className="bg-feather">
      <div className="container-page section-space grid gap-x-12 gap-y-8 sm:gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:grid-rows-[auto_1fr]">
        <h2 id="questions-title" className="text-mega lg:text-[clamp(4rem,7vw,6rem)]">
          Fair questions
        </h2>
        <div className="border-t-4 border-magpie lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {questions.map((question, index) => (
            <details key={question.ask} open={index === 0} className="question border-b-4 border-magpie">
              <summary className="-mx-4 flex min-h-18 items-center gap-4 rounded-[1.25rem] px-4 py-3 sm:min-h-20 sm:gap-6 sm:py-4">
                <h3 className="mr-auto text-heading max-sm:text-[1.1875rem]">{question.ask}</h3>
                <svg
                  aria-hidden
                  viewBox="0 0 44 44"
                  className="question-mark size-11 shrink-0"
                  fill="none"
                  stroke="#15161A"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="22" cy="22" r="20" fill="#FFD21F" strokeWidth="4" />
                  <path d="M13 22 H31" strokeWidth="5" />
                  <path className="question-stem" d="M22 13 V31" strokeWidth="5" />
                </svg>
              </summary>
              <p className="max-w-[44ch] pb-7 text-lead font-medium">{question.answer}</p>
            </details>
          ))}
        </div>
        <div className="text-lead font-medium lg:self-end">
          <p>Got one we haven’t covered?</p>
          <a
            href={`mailto:${site.contactEmail}`}
            className="inline-flex min-h-11 items-center rounded-lg font-bold underline decoration-[3px] underline-offset-4"
          >
            {site.contactEmail}
          </a>
        </div>
      </div>
    </section>
  );
}
