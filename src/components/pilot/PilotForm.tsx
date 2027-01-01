"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Mags } from "@/components/brand/Mags";
import { Button } from "@/components/ui";
import { site } from "@/config";
import {
  checkEnquiry,
  HONEYPOT,
  limits,
  roles,
  type FieldErrors,
  type PilotField,
  type PilotReply,
} from "@/lib/pilot";

type Status = "ready" | "sending" | "sent";

const OFFLINE: PilotReply = {
  sent: false,
  message:
    "We couldn’t reach the server, so your message wasn’t sent. Check your connection and try again.",
};

/** Posts to our own API and trusts nothing but a clear `sent: true`. */
async function post(details: Record<string, unknown>): Promise<PilotReply> {
  try {
    const response = await fetch("/api/pilot", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(details),
    });
    const reply = (await response.json()) as PilotReply;
    if (response.ok && reply.sent === true) return { sent: true };
    return "message" in reply && reply.message ? reply : OFFLINE;
  } catch {
    return OFFLINE;
  }
}

export function PilotForm() {
  const [status, setStatus] = useState<Status>("ready");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [failure, setFailure] = useState<string>();
  const form = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLDivElement>(null);

  // The form has just vanished from under them, so show what replaced it.
  useEffect(() => {
    if (status !== "sent") return;
    success.current?.scrollIntoView({ block: "center" });
    success.current?.querySelector("h3")?.focus({ preventScroll: true });
  }, [status]);

  function showErrors(found: FieldErrors) {
    setErrors(found);
    const first = (["name", "email", "school", "role", "message"] as const).find(
      (field) => found[field],
    );
    const control = first && form.current?.elements.namedItem(first);
    if (control instanceof HTMLElement) control.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const details = Object.fromEntries(new FormData(event.currentTarget));
    setFailure(undefined);

    const { errors: found } = checkEnquiry(details);
    if (Object.keys(found).length > 0) return showErrors(found);

    setErrors({});
    setStatus("sending");
    const reply = await post(details);
    if (reply.sent) return setStatus("sent");

    setStatus("ready");
    setFailure(reply.message);
    if (reply.errors) showErrors(reply.errors);
  }

  if (status === "sent") {
    return (
      <div ref={success} data-sent className="flex min-h-[26rem] flex-col items-start justify-center lg:h-full">
        <Mags mood="cheer" label="Mags the magpie, cheering" className="max-w-52 lg:max-w-64" />
        <h3 tabIndex={-1} className="mt-8 max-w-[14ch] text-title outline-none">
          Got it. We’ll be in touch soon.
        </h3>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      ref={form}
      method="post"
      action="/api/pilot"
      noValidate
      onSubmit={onSubmit}
      aria-busy={sending}
      className="grid gap-x-4 gap-y-5 sm:grid-cols-2"
    >
      <Field name="name" label="Your name" error={errors.name}>
        {(props) => <input {...props} type="text" autoComplete="name" required />}
      </Field>
      <Field name="email" label="School email" error={errors.email}>
        {(props) => (
          <input
            {...props}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
          />
        )}
      </Field>
      <Field name="school" label="School" error={errors.school}>
        {(props) => <input {...props} type="text" autoComplete="organization" required />}
      </Field>
      <Field name="role" label="Your role" error={errors.role}>
        {(props) => (
          <span className="select-wrap">
            <select {...props} defaultValue="" required>
              <option value="" disabled>
                Choose one
              </option>
              {roles.map((role) => (
                <option key={role}>{role}</option>
              ))}
            </select>
            <svg aria-hidden viewBox="0 0 28 28" fill="none" stroke="#15161A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 11 C9 16 12 18.5 14 20 C16 18.5 19 16 22 11" />
            </svg>
          </span>
        )}
      </Field>
      <Field
        name="message"
        label="Anything we should know?"
        optional
        hint="Please leave out student names and details."
        error={errors.message}
        className="sm:col-span-2"
      >
        {(props) => <textarea {...props} rows={4} />}
      </Field>

      <div aria-hidden className="honeypot">
        <label>
          Leave this blank
          <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="sm:col-span-2">
        <div role="alert">
          {failure && (
            <p className="outline-thick mb-5 rounded-[1.25rem] bg-galah px-5 py-4 font-semibold">
              {failure}{" "}
              <a
                href={`mailto:${site.contactEmail}`}
                className="font-bold break-words underline decoration-[3px] underline-offset-4"
              >
                {site.contactEmail}
              </a>
            </p>
          )}
        </div>
        <Button type="submit" tone="white" aria-disabled={sending} data-pressed={sending}>
          {sending ? "Sending…" : "Send it"}
        </Button>
        <p className="mt-5 max-w-[46ch] text-[0.9375rem] font-medium text-balance">
          We’ll only use this to reply to you about a pilot. Here’s our{" "}
          <Link href="/privacy" className="font-bold underline decoration-2 underline-offset-4">
            privacy page
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

type ControlProps = {
  id: string;
  name: PilotField;
  maxLength?: number;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
  className: string;
};

function Field({
  name,
  label,
  optional = false,
  hint,
  error,
  className = "",
  children,
}: {
  name: PilotField;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: (props: ControlProps) => ReactNode;
}) {
  const id = `pilot-${name}`;
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");

  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={id} className="mb-1.5 font-bold">
        {label}
        {optional && <span className="font-medium"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-1 mb-2 text-[0.9375rem] font-medium">
          {hint}
        </p>
      )}
      {children({
        id,
        name,
        maxLength: name === "message" ? undefined : limits[name],
        "aria-invalid": Boolean(error),
        "aria-describedby": described || undefined,
        className: "control",
      })}
      {error && (
        <p id={`${id}-error`} className="mt-2 rounded-xl bg-galah px-3.5 py-2 text-[0.9375rem] leading-snug font-semibold">
          {error}
        </p>
      )}
    </div>
  );
}
