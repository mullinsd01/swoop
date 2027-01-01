import type { ReactNode } from "react";
import { CoverWeek } from "@/components/mockups/CoverWeek";
import { EarnedTime } from "@/components/mockups/EarnedTime";
import { RunSheet } from "@/components/mockups/RunSheet";
import { TextThread } from "@/components/mockups/TextThread";
import { Tabs, type Tab } from "@/components/Tabs";

const audiences: readonly Tab[] = [
  {
    name: "Teachers",
    tone: "yellow",
    panel: (
      <Panel
        title={["Rest up.", "Here’s what they learned."]}
        lead={
          <>
            One text when you’re sick, a{" "}
            <span className="whitespace-nowrap">one-minute</span> read when you’re back.
          </>
        }
        detail="In a pilot, lessons come from your faculty’s own program, and you can check them before they’re used."
        columns="md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
        mockup={<TextThread />}
      />
    ),
  },
  {
    name: "Casuals",
    tone: "sky",
    panel: (
      <Panel
        title={["Never taught it?", "You’re sorted."]}
        lead="A clear run sheet, and a live view of who’s stuck."
        detail="You’ll know what’s next, what to ask and which desk to head for."
        columns="lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]"
        mockup={<RunSheet />}
        titleAcross
      />
    ),
  },
  {
    name: "Students",
    tone: "black",
    panel: (
      <Panel
        title={["Nice try.", "The lesson’s still on."]}
        lead="Short chunks, hints, and finishing early earns you your own study time."
        detail="Get one wrong and you get a hint, not a cross."
        columns="md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
        mockup={<EarnedTime />}
      />
    ),
  },
  {
    name: "School leaders",
    tone: "white",
    panel: (
      <Panel
        title={["Casual lessons", "that count."]}
        lead="You already pay for the cover. Make sure the lesson happens."
        detail="In a pilot, you’ll see which cover lessons ran and how many students finished."
        columns="lg:grid-cols-2"
        mockup={<CoverWeek />}
      />
    ),
  },
];

export function WhoItsFor() {
  return (
    <section aria-labelledby="who-title" className="overflow-clip bg-feather">
      <div className="container-page pb-10 lg:pb-14">
        <h2 id="who-title" className="text-mega">
          Who it’s for
        </h2>
        <p className="mt-5 text-lead font-medium">
          Everyone who’s ever been in a casual lesson. Pick your seat.
        </p>
      </div>
      <Tabs label="Who it’s for" tabs={audiences} />
    </section>
  );
}

function Panel({
  title,
  lead,
  detail,
  columns,
  mockup,
  titleAcross = false,
}: {
  /** One line, or one thought, at a time. */
  title: readonly string[];
  lead: ReactNode;
  detail: string;
  columns: string;
  mockup: ReactNode;
  /** On large screens, run the title over the top and put the mockup first. */
  titleAcross?: boolean;
}) {
  const heading = (
    <h3
      className={`text-[clamp(2.25rem,6vw,4.75rem)] leading-[0.98] tracking-[-0.03em] ${
        titleAcross ? "max-lg:-mb-4 lg:col-span-2" : "mb-6"
      }`}
    >
      {title.map((line) => (
        <span key={line} className={`block ${titleAcross ? "lg:inline" : "max-w-[13ch]"}`}>
          {line}{" "}
        </span>
      ))}
    </h3>
  );

  return (
    <div className={`container-page grid items-center gap-x-8 gap-y-10 lg:gap-x-14 ${columns}`}>
      {titleAcross && heading}
      <div className={titleAcross ? "lg:order-last" : ""}>
        {!titleAcross && heading}
        <p className="max-w-[32ch] text-lead font-semibold">{lead}</p>
        <p className="mt-3 max-w-[38ch] text-lead font-medium">{detail}</p>
      </div>
      <div className="tab-rise">{mockup}</div>
    </div>
  );
}
