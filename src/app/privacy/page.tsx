import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Mags } from "@/components/brand/Mags";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { privacyUpdated, site } from "@/config";

const description =
  "What the Swoop website collects, why, who handles it, and how to have it deleted.";

export const metadata: Metadata = {
  title: "Privacy",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title: "Privacy at Swoop", description, url: "/privacy" },
};

export default function PrivacyPage() {
  const email = (
    <a
      href={`mailto:${site.contactEmail}`}
      className="font-bold break-words underline decoration-2 underline-offset-4"
    >
      {site.contactEmail}
    </a>
  );

  return (
    <>
      <Header />
      <main id="content">
        <div className="bg-sky">
          <div className="container-page flex items-end justify-between gap-x-12 pt-36 pb-12 lg:pt-44 lg:pb-0">
            <div className="lg:pb-16">
              <h1 className="text-mega">Privacy, in plain words</h1>
              <p className="mt-7 max-w-[48ch] text-lead font-medium">
                Swoop hasn’t launched yet. The only personal details this website
                asks for are the ones you type into the pilot form.
              </p>
            </div>
            <Mags look="left" className="max-w-[17rem] shrink-0 max-lg:hidden" />
          </div>
        </div>

        <div className="container-page py-12 lg:py-20">
          <Part title="What the form collects">
            <p>
              Your name, school email, school, role, and a message if you write
              one. Please don’t include anything about students.
            </p>
          </Part>
          <Part title="Why we ask">
            <p>
              So we can reply to you and work out whether a pilot suits your
              school. We don’t use it for anything else.
            </p>
          </Part>
          <Part title="Who handles it">
            <p>
              <strong className="font-bold">Vercel</strong> hosts this website
              and runs the form. Like most web hosts, it keeps technical logs,
              which can include your IP address.
            </p>
            <p>
              <strong className="font-bold">Resend</strong> delivers your message
              to our inbox as an email, and keeps a record of emails it sends.
            </p>
            <p>Both companies may store or process data outside Australia.</p>
          </Part>
          <Part title="The example lesson">
            <p>
              Your answers stay on your device while the page is open. They’re
              never stored or sent to us.
            </p>
          </Part>
          <Part title="Cookies and tracking">
            <p>None. No cookies, no ads and no analytics.</p>
          </Part>
          <Part title="Having your details deleted">
            <p>
              Email {email} and ask. If you can, use the address you gave us, so
              we can find your message. You can also ask to see or correct what
              we have.
            </p>
          </Part>
          <Part title="Pilots and students">
            <p>
              Pilots are designed to run without student names. We’ll agree on
              any data with your school before starting.
            </p>
          </Part>
          <p className="border-t-4 border-magpie pt-6 font-medium">
            Last updated {privacyUpdated}.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-12 gap-y-3 border-t-4 border-magpie py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
      <h2 className="text-heading">{title}</h2>
      <div className="max-w-[52ch] space-y-3 text-lead font-medium">{children}</div>
    </section>
  );
}
