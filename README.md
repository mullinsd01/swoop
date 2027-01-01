# Swoop

The marketing site for Swoop: one page, a privacy page and a 404. Built with
Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Before launch

- [ ] **Get the privacy page reviewed.** `/privacy` is a plain-English draft
      that nobody qualified has checked. It lives in `src/app/privacy/page.tsx`,
      and its date is in `src/config.ts`.
- [ ] **Swap in the real contact email.** `contactEmail` in `src/config.ts` is
      `hello@swoop.example`, a placeholder that can never receive mail.
- [ ] **Connect the pilot form** using the variables below, then send yourself a
      test message. The sending code has only been tested against a stand-in for
      Resend, not the real thing.
- [ ] **Limit how often the form can be used.** A hidden field catches simple
      bots, but nothing caps the number of messages. A Vercel Firewall rate limit
      on `/api/pilot` would do it without any code.

## Run it

You'll need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command                         | What it does                      |
| ------------------------------- | --------------------------------- |
| `npm run build` and `npm start` | Builds and serves the live version |
| `npm run lint`                  | Checks the code with ESLint       |
| `npm run typecheck`             | Checks the types                  |

## Environment variables

Put these in `.env.local` on your own computer (git ignores it), and in the
project's settings on Vercel.

| Name                   | Needed?      | What it is                                                                                              |
| ---------------------- | ------------ | ------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`       | For the form | An API key from [Resend](https://resend.com) that can send email                                         |
| `PILOT_TO_EMAIL`       | For the form | Where pilot enquiries go. Separate more than one with commas                                            |
| `PILOT_FROM_EMAIL`     | For the form | Who they come from, on a domain you've verified with Resend, like `Swoop <pilots@your-domain.com.au>`   |
| `NEXT_PUBLIC_SITE_URL` | Optional     | The site's full address, starting with `https://`. On Vercel it defaults to the project's own domain    |

The site runs without any of them. Until the first three are set, the form tells
people their message wasn't sent and gives them the contact email instead, and
the server log says which ones are missing. It only says "Got it" once Resend has
accepted the message.

## Deploy to Vercel

1. Import this repository into Vercel. The default settings work.
2. Add the environment variables. If the site is already deployed, redeploy it so
   they take effect.
3. Add your domain.
4. Send a test message through the form.

## Where things are

| Place                      | What's there                                                                  |
| -------------------------- | ----------------------------------------------------------------------------- |
| `src/config.ts`            | Prices, contact email, menu links, page title and description                 |
| `src/components/sections/` | Each section of the page, with its words                                      |
| `src/lib/lesson.ts`        | The playable lesson's questions, hints and explanations                       |
| `src/components/brand/`    | `Logo`, `LogoMark`, `Mags` and the swoop stroke                               |
| `src/app/`                 | The pages, the form's API, and the share image and icons made from the logo   |
| `next.config.ts`           | Security headers. The live site only loads its own files, so if you ever add an outside script, font or embed, allow it here and update the privacy page |
