/**
 * Everything that is likely to change lives here: contact details, prices,
 * links and the words search engines see. Change it once, it changes everywhere.
 */

export const site = {
  name: "Swoop",
  tagline: "Casual lessons that count.",
  title: "Swoop: casual lessons that count",
  description:
    "Teacher’s away? Swoop gives the casual a lesson students actually do, and shows the teacher what they learned. Now looking for our first pilot schools.",

  /**
   * Shown in the footer, on the privacy page and whenever the form can't send.
   * `.example` is a reserved domain that can never receive mail, so nobody's
   * message ends up with a stranger. Swap in the real inbox before launch.
   */
  contactEmail: "hello@swoop.example",

  madeIn: "Made in Western Sydney.",
  language: "en-AU",
} as const;

/** Vercel sets this one itself. It's the project's own domain, without the https. */
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** The full address of the live site. Used for share images and the sitemap. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000")
).replace(/\/+$/, "");

export const pilotCta = { label: "Start a pilot", href: "/#pilot" } as const;

export const navLinks = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Try it", href: "/#try-it" },
  { label: "Pricing", href: "/#pricing" },
] as const;

export const pricing = {
  pilot: {
    name: "Pilot",
    scope: "One faculty, one term.",
    price: "Let’s talk",
    includes: [
      "Lessons built from your faculty’s own program",
      "Your teachers can review a lesson before it’s used",
      "A Flyby after every Swoop",
      "A say in what we build next",
    ],
  },
  school: {
    name: "Whole school",
    scope: "Every faculty, all year.",
    perStudent: 15,
    unit: "per student, per year",
    /** School size used for the worked example under the price. */
    exampleStudents: 800,
    note: "Planned pricing. Pilot schools help us get it right.",
  },
} as const;

export const privacyUpdated = "1 January 2027";
