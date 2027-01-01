import { createHash } from "node:crypto";
import { Resend } from "resend";
import { site } from "@/config";
import { checkEnquiry, HONEYPOT, type Enquiry, type PilotReply } from "@/lib/pilot";

export const maxDuration = 20;

const MAX_BODY = 20_000;
const SEND_TIMEOUT = 10_000;
const ENV_NAMES = ["RESEND_API_KEY", "PILOT_TO_EMAIL", "PILOT_FROM_EMAIL"] as const;

/**
 * Receives the pilot form and emails it through Resend. It only ever answers
 * `sent: true` once Resend has accepted the message and given it an id.
 */
export async function POST(request: Request) {
  // A form posted without JavaScript. Say plainly that nothing was sent.
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return new Response(
      `Your message wasn't sent. This form needs JavaScript. You can email us instead: ${site.contactEmail}`,
      { status: 415, headers: { "content-type": "text/plain; charset=utf-8" } },
    );
  }

  const input = await readJson(request);
  if (!input) {
    return reply(400, {
      sent: false,
      message: "Something went wrong on the way, so your message wasn’t sent. Please try again.",
    });
  }

  if (input[HONEYPOT]) {
    return reply(400, {
      sent: false,
      message: "That looked like spam, so it wasn’t sent. If you’re a real person, please email us instead.",
    });
  }

  const { enquiry, errors } = checkEnquiry(input);
  if (Object.keys(errors).length > 0) {
    return reply(422, {
      sent: false,
      message: "Your message wasn’t sent yet. A couple of things need fixing first.",
      errors,
    });
  }

  const missing = ENV_NAMES.filter((name) => !process.env[name]?.trim());
  if (missing.length > 0) {
    console.error(`Pilot form can't send. Missing environment variables: ${missing.join(", ")}`);
    return reply(503, {
      sent: false,
      message: "This form isn’t connected to our inbox yet, so your message wasn’t sent. Please email us instead.",
    });
  }

  return (await send(enquiry))
    ? reply(200, { sent: true })
    : reply(502, {
        sent: false,
        message: "We couldn’t send your message. Please try again in a minute, or email us instead.",
      });
}

function reply(status: number, body: PilotReply) {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  if (Number(request.headers.get("content-length")) > MAX_BODY) return null;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return null;
    const value: unknown = JSON.parse(text);
    return value !== null && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

async function send(enquiry: Enquiry) {
  const text = [
    "New pilot enquiry from the Swoop website.",
    "",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `School: ${enquiry.school}`,
    `Role: ${enquiry.role}`,
    "",
    "Message:",
    enquiry.message || "(none)",
  ].join("\n");

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data, error } = await resend.emails.send(
      {
        from: process.env.PILOT_FROM_EMAIL!,
        to: process.env.PILOT_TO_EMAIL!.split(",").map((address) => address.trim()),
        replyTo: enquiry.email,
        subject: `Pilot enquiry: ${enquiry.school}`,
        text,
      },
      {
        // Sending the same details twice, say after a timeout, only emails once.
        idempotencyKey: `pilot-${createHash("sha256").update(text).digest("hex")}`,
        signal: AbortSignal.timeout(SEND_TIMEOUT),
      },
    );
    if (error) console.error(`Resend refused a pilot enquiry: ${error.name}: ${error.message}`);
    return Boolean(data?.id);
  } catch (error) {
    console.error("Couldn't reach Resend to send a pilot enquiry.", error);
    return false;
  }
}
