import { ExampleTag } from "@/components/ui";

const lessons = [
  { when: "Mon, period 3", lesson: "Year 12 Physics", finished: "24 of 28", status: "Flyby sent" },
  { when: "Tue, period 1", lesson: "Year 9 Maths", finished: "26 of 29", status: "Flyby sent" },
  { when: "Wed, period 5", lesson: "Year 10 English", finished: "21 of 27", status: "Flyby sent" },
  { when: "Thu, period 2", lesson: "Year 8 Science", finished: "", status: "Lesson ready" },
];

/**
 * A plain weekly view: which cover lessons ran, and what came of them. On phones
 * each row folds into two lines. The roles are spelled out because some browsers
 * stop treating a table as a table once its layout changes.
 */
export function CoverWeek() {
  return (
    <div className="outline-thick overflow-clip rounded-panel bg-feather">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b-4 border-magpie bg-sky px-5 py-4 sm:px-7 lg:py-5">
        <p className="font-display text-xl font-extrabold tracking-tight lg:text-2xl">
          Cover this week
        </p>
        <ExampleTag>Example school</ExampleTag>
      </div>
      <table role="table" className="w-full text-left max-sm:block">
        <caption className="sr-only">
          Example of a week of casual lessons, with how many students finished each one
        </caption>
        <thead role="rowgroup" className="max-sm:sr-only">
          <tr role="row" className="border-b-[3px] border-magpie text-[0.9375rem]">
            <th role="columnheader" scope="col" className="py-3 pr-3 pl-7 font-semibold">
              Lesson
            </th>
            <th role="columnheader" scope="col" className="px-3 py-3 font-semibold">
              Finished
            </th>
            <th role="columnheader" scope="col" className="py-3 pr-7 pl-3 font-semibold">
              Status
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {lessons.map((row) => (
            <tr
              role="row"
              key={row.lesson}
              className="border-b-[3px] border-magpie last:border-b-0 max-sm:grid max-sm:grid-cols-[1fr_auto] max-sm:items-center max-sm:gap-x-3 max-sm:px-5 max-sm:py-3.5"
            >
              <th
                role="rowheader"
                scope="row"
                className="font-bold max-sm:row-span-2 sm:py-4 sm:pr-3 sm:pl-7"
              >
                {row.lesson}
                <span className="mt-0.5 block text-[0.9375rem] font-medium">{row.when}</span>
              </th>
              <td
                role="cell"
                className="font-semibold whitespace-nowrap tabular-nums max-sm:col-start-2 max-sm:row-start-2 max-sm:mt-1 max-sm:text-right max-sm:text-[0.9375rem] max-sm:font-medium sm:px-3 sm:py-4"
              >
                {row.finished ? (
                  <>
                    {row.finished}
                    <span className="sm:hidden"> finished</span>
                  </>
                ) : (
                  <span className="font-medium">Not yet</span>
                )}
              </td>
              <td
                role="cell"
                className="max-sm:col-start-2 max-sm:row-start-1 max-sm:justify-self-end sm:py-4 sm:pr-7 sm:pl-3"
              >
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[0.9375rem] leading-tight font-semibold whitespace-nowrap ${
                    row.finished ? "bg-swoop" : "bg-sky"
                  }`}
                >
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
