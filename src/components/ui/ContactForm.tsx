"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { site } from "@/content/site";
import { contactSchema, fieldErrors, type ContactField } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "./icons";

type Status = "idle" | "sending" | "success" | "error";
const f = site.contact.form;
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&";

/** Scrambles the label while `active` (the "sending" state of the submit button). */
function useScramble(text: string, active: boolean) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setOut(
        Array.from(text, (c) => (c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""),
      );
    }, 60);
    return () => clearInterval(id);
  }, [text, active]);
  return active ? out : text;
}

function Field({
  name,
  label,
  error,
  children,
}: {
  name: ContactField;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      {children}
      <label
        htmlFor={`contact-${name}`}
        className="type-label pointer-events-none absolute top-5 left-0 origin-left text-muted transition-all duration-300 ease-reveal peer-focus:top-0 peer-focus:scale-90 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:scale-90"
      >
        {label}
      </label>
      <p id={`contact-${name}-error`} className="mt-2 min-h-5 text-sm text-red-700 dark:text-red-400">
        {error}
      </p>
    </div>
  );
}

const inputClass =
  "peer block w-full border-0 border-b border-line bg-transparent px-0 pt-6 pb-2 text-lead text-fg outline-none transition-colors placeholder:text-transparent focus:border-fg aria-invalid:border-red-600";

/**
 * Contact form (§5.9): native constraints + the shared zod/mini schema, honeypot, loading scramble,
 * success check and retry. Loaded only when the Contact section nears the viewport.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [serverError, setServerError] = useState("");
  const [lastPayload, setLastPayload] = useState<Record<string, FormDataEntryValue> | null>(null);
  const submitLabel = useScramble(status === "sending" ? f.sending : f.submit, status === "sending");

  const send = async (payload: Record<string, FormDataEntryValue>) => {
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; fields?: typeof errors };
      if (res.ok) return setStatus("success");
      if (data.fields) setErrors(data.fields);
      setServerError(res.status === 429 ? f.errors.rateLimited : f.error);
      setStatus("error");
    } catch {
      setServerError(f.error);
      setStatus("error");
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    const result = contactSchema.safeParse(payload);
    if (!result.success) {
      const next = fieldErrors(result.error.issues);
      setErrors(next);
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    setLastPayload(payload);
    send(payload);
  };

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-start justify-center gap-6">
        <svg viewBox="0 0 52 52" className="size-16 text-live" aria-hidden="true">
          <circle
            cx="26"
            cy="26"
            r="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="animate-draw [stroke-dasharray:151] [stroke-dashoffset:151]"
          />
          <path
            d="M15 27l7 7 15-16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw [animation-delay:0.4s] [stroke-dasharray:40] [stroke-dashoffset:40]"
          />
        </svg>
        <p className="font-display text-statement font-semibold tracking-[-0.03em]">{f.success}</p>
      </div>
    );
  }

  const describe = (name: ContactField) => (errors[name] ? `contact-${name}-error` : undefined);

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          {f.honeypot}
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
        <Field name="name" label={f.name} error={errors.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={80}
            placeholder={f.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describe("name")}
            className={inputClass}
          />
        </Field>
        <Field name="email" label={f.email} error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            placeholder={f.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe("email")}
            className={inputClass}
          />
        </Field>
      </div>

      <div className="relative">
        <label htmlFor="contact-subject" className="type-label text-muted">
          {f.subject}
        </label>
        {/* Native arrow off (its colour doesn't follow the theme); our chevron uses currentColor and lets
            clicks fall through to the select. Options get the page colours so the open list reads in
            both themes. */}
        <div className="relative text-fg">
          <select
            id="contact-subject"
            name="subject"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={describe("subject")}
            className={cn(
              inputClass,
              "cursor-pointer appearance-none pt-2 pr-9 [&:invalid]:text-muted [&_option]:bg-bg [&_option]:text-fg",
            )}
          >
            <option value="" disabled>
              {f.subjectPlaceholder}
            </option>
            {f.subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-1 size-5 -translate-y-1/2" />
        </div>
        <p id="contact-subject-error" className="mt-2 min-h-5 text-sm text-red-700 dark:text-red-400">
          {errors.subject}
        </p>
      </div>

      <Field name="message" label={f.message} error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          placeholder={f.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describe("message")}
          className={cn(inputClass, "resize-y")}
        />
      </Field>

      <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="type-label relative h-12 min-w-44 overflow-hidden rounded-[2px] bg-fg px-6 text-bg transition-colors duration-300 hover:bg-accent disabled:cursor-wait"
        >
          {submitLabel}
        </button>
        <p className="text-sm text-muted">{f.privacy}</p>
      </div>

      <div role="status" aria-live="polite" className="min-h-6">
        {status === "error" && (
          <p className="flex flex-wrap items-center gap-4 text-sm text-red-700 dark:text-red-400">
            {serverError}
            {lastPayload && (
              <button
                type="button"
                onClick={() => send(lastPayload)}
                className="type-label link-underline text-fg"
              >
                {f.retry}
              </button>
            )}
          </p>
        )}
      </div>
    </form>
  );
}
