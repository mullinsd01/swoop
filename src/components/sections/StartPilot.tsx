import { Mags } from "@/components/brand/Mags";
import { Underline } from "@/components/brand/Underline";
import { PilotForm } from "@/components/pilot/PilotForm";
import { site } from "@/config";

export function StartPilot() {
  return (
    <section id="pilot" aria-labelledby="pilot-title" className="overflow-clip bg-swoop">
      <div className="container-page section-space grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="flex flex-col">
          <h2 id="pilot-title" className="text-[clamp(3rem,7vw,6.25rem)] leading-[0.95] tracking-[-0.03em]">
            Got a class that needs a{" "}
            <Underline color="var(--feather)">Swoop?</Underline>
          </h2>
          <p className="pilot-ask mt-8 max-w-[34ch] text-lead font-medium">
            We’re looking for our first pilot schools. Tell us where you teach
            and we’ll write back.
          </p>
          <Mags look="right" className="pilot-mags mt-auto max-w-60 pt-10 max-lg:hidden" />
        </div>
        <div className="relative">
          <noscript>
            <p className="outline-thick mb-6 rounded-[1.25rem] bg-feather px-5 py-4 font-semibold">
              This form needs JavaScript. You can email us instead:{" "}
              <a href={`mailto:${site.contactEmail}`} className="underline">
                {site.contactEmail}
              </a>
            </p>
          </noscript>
          <PilotForm />
        </div>
      </div>
    </section>
  );
}
