import { Underline } from "@/components/brand/Underline";
import { Lesson } from "@/components/lesson/Lesson";

export function TryIt() {
  return (
    <section id="try-it" aria-labelledby="try-title" className="overflow-clip bg-feather">
      <div className="container-page section-space">
        <h2 id="try-title" className="text-mega">
          Go on, do a <Underline>Swoop.</Underline>
        </h2>
        <div id="lesson" className="mt-7">
          <p className="text-lead font-semibold">
            Example lesson: Year&nbsp;12&nbsp;Physics, projectile motion
          </p>
          <noscript>
            <p className="mt-6 rounded-2xl bg-galah px-5 py-4 font-semibold">
              This lesson needs JavaScript to run. You can still read the rest of
              the page without it.
            </p>
          </noscript>
          <Lesson />
        </div>
      </div>
    </section>
  );
}
