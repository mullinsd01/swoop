import { Underline } from "@/components/brand/Underline";
import { LostPeriod } from "./LostPeriod";

export function Problem() {
  return (
    <section aria-labelledby="problem-title" className="on-black bg-magpie text-feather">
      <LostPeriod>
        {/* Borrows a little of the gap beside it, to stay on two lines. */}
        <h2 id="problem-title" className="text-mega lg:-mr-8">
          “Just work <Underline>quietly.”</Underline>
        </h2>
        <p className="mt-8 max-w-[38ch] text-lead font-medium">
          Three words that usually mean a lost lesson. The work doesn’t count,
          the teacher never sees it, and the casual may never have taught the
          subject.
        </p>
      </LostPeriod>
    </section>
  );
}
