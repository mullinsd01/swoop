import { Tick } from "@/components/mockups/StepVisuals";
import { ButtonLink, ExampleTag } from "@/components/ui";
import { pilotCta, pricing } from "@/config";

const dollars = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
  maximumFractionDigits: 0,
});

export function Pricing() {
  const { pilot, school } = pricing;

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-sky">
      <div className="container-page section-space">
        <h2 id="pricing-title" className="text-mega">
          Simple pricing.
        </h2>

        <div className="outline-thick mt-10 grid overflow-clip rounded-panel bg-feather md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:mt-14">
          <div className="p-6 sm:p-8 lg:p-12">
            <h3 className="text-heading">{pilot.name}</h3>
            <p className="text-lead font-medium">{pilot.scope}</p>
            <p className="mt-6 font-display text-[clamp(3rem,6vw,5rem)] leading-[0.95] font-extrabold tracking-[-0.03em]">
              {pilot.price}
            </p>
            <ul className="mt-8 space-y-3 font-medium">
              {pilot.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <Tick />
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href={pilotCta.href} className="mt-9">
              {pilotCta.label}
            </ButtonLink>
          </div>

          <div className="flex flex-col border-t-4 border-magpie md:border-t-0 md:border-l-4">
            <div className="p-6 sm:p-8 lg:p-12">
              <h3 className="text-heading">{school.name}</h3>
              <p className="text-lead font-medium">{school.scope}</p>
              <p className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2">
                <span className="font-display text-[clamp(3rem,6vw,5rem)] leading-[0.95] font-extrabold tracking-[-0.03em]">
                  {dollars.format(school.perStudent)}
                </span>
                <span className="pb-1 text-lead font-semibold">{school.unit}</span>
              </p>
              <p className="mt-6 max-w-[34ch] font-medium">{school.note}</p>
            </div>
            <div className="flex flex-1 flex-col items-start justify-center border-t-4 border-magpie bg-sky p-6 sm:p-8 lg:px-12">
              <ExampleTag />
              <p className="mt-4 font-medium">
                A school with {school.exampleStudents} students would pay
                <span className="mt-1 block font-display text-heading font-extrabold">
                  {dollars.format(school.perStudent * school.exampleStudents)} a year.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
