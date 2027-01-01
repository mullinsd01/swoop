/**
 * The pilot form's rules, shared by the browser and the server so they can
 * never disagree about what's valid. The server always has the final say.
 */

export const roles = [
  "Head teacher",
  "Principal or deputy",
  "Teacher",
  "Casual teacher",
  "Something else",
] as const;

export type PilotField = "name" | "email" | "school" | "role" | "message";
export type Enquiry = Record<PilotField, string>;
export type FieldErrors = Partial<Record<PilotField, string>>;

/** A field people never see. Only spam bots fill it in. */
export const HONEYPOT = "leave_this_blank";

export const limits = {
  name: 100,
  email: 254,
  school: 160,
  role: 40,
  message: 2000,
} as const satisfies Record<PilotField, number>;

const LOOKS_LIKE_EMAIL = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]{2,}$/;

/** One tidy line: no line breaks or control characters to smuggle into an email. */
function oneLine(value: unknown) {
  return typeof value === "string"
    ? value.replace(/[\p{Cc}\p{Zl}\p{Zp}\s]+/gu, " ").trim()
    : "";
}

function paragraphs(value: unknown) {
  return typeof value === "string"
    ? value
        .replace(/\r\n?/g, "\n")
        .replace(/[^\P{Cc}\n\t]/gu, "")
        .trim()
    : "";
}

export function checkEnquiry(input: Record<string, unknown>): {
  enquiry: Enquiry;
  errors: FieldErrors;
} {
  const enquiry: Enquiry = {
    name: oneLine(input.name),
    email: oneLine(input.email),
    school: oneLine(input.school),
    role: oneLine(input.role),
    message: paragraphs(input.message),
  };
  const errors: FieldErrors = {};

  if (!enquiry.name) errors.name = "Tell us your name, so we know who to write to.";
  else if (enquiry.name.length > limits.name) errors.name = "That’s a bit long. Try a shorter version.";

  if (!enquiry.email) errors.email = "We need an email address to reply to.";
  else if (enquiry.email.length > limits.email || !LOOKS_LIKE_EMAIL.test(enquiry.email))
    errors.email = "That email doesn’t look right. Check it for typos.";

  if (!enquiry.school) errors.school = "Which school are you from?";
  else if (enquiry.school.length > limits.school) errors.school = "That’s a bit long. Try a shorter version.";

  if (!(roles as readonly string[]).includes(enquiry.role)) errors.role = "Pick the closest match.";

  if (enquiry.message.length > limits.message)
    errors.message = `Keep it under ${limits.message.toLocaleString("en-AU")} characters. It’s ${enquiry.message.length.toLocaleString("en-AU")} now.`;

  return { enquiry, errors };
}

export type PilotReply =
  | { sent: true }
  | { sent: false; message: string; errors?: FieldErrors };
