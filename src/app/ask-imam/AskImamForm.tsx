"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { site } from "@/lib/site";

const TOPICS = [
  "General question",
  "Islamic ruling (fiqh)",
  "Salah & worship",
  "Marriage & family",
  "Quran Maktab & Institute",
  "Something else",
];

const labelClass =
  "text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-gold-700";
const inputClass =
  "mt-1.5 w-full rounded-lg border border-navy-900/15 bg-white px-3.5 py-3 text-base text-navy-900 outline-none transition focus:border-gold-500";

type Status = "idle" | "sending" | "sent" | "error";

export default function AskImamForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const data = Object.fromEntries(new FormData(formEl).entries());
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Sorry, your question couldn't be sent right now.");
      }
      formEl.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sorry, your question couldn't be sent right now.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="card p-6 text-center sm:p-8">
        <p className="font-display text-[1.75rem] font-semibold text-navy-900">
          JazakAllahu khayran
        </p>
        <p className="mt-2 leading-relaxed text-navy-700">
          Your question has been sent. We&rsquo;ll reply to the email you gave,
          in sha&rsquo; Allah.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-outline-navy mt-6 w-full sm:w-auto"
        >
          Ask Another Question
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-5 sm:p-8">
      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="ask-name" className={labelClass}>
              Your Name
            </label>
            <input id="ask-name" name="name" type="text" required maxLength={100} autoComplete="name" className={inputClass} />
          </div>
          <div>
            <label htmlFor="ask-email" className={labelClass}>
              Email
            </label>
            <input id="ask-email" name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="ask-phone" className={labelClass}>
              Phone <span className="normal-case tracking-normal text-navy-500">(optional)</span>
            </label>
            <input id="ask-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={inputClass} />
          </div>
          <div>
            <label htmlFor="ask-topic" className={labelClass}>
              Topic
            </label>
            <select id="ask-topic" name="topic" defaultValue={TOPICS[0]} className={inputClass}>
              {TOPICS.map((topic) => (
                <option key={topic}>{topic}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="ask-question" className={labelClass}>
            Your Question
          </label>
          <textarea
            id="ask-question"
            name="question"
            required
            minLength={5}
            maxLength={5000}
            rows={6}
            className={`${inputClass} resize-y`}
          />
        </div>

        {/* Honeypot: hidden from people, filled in by spam bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="ask-website">Website</label>
          <input id="ask-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {status === "error" && error && (
          <p role="alert" className="text-sm font-medium text-red-600">
            {error} You can also email{" "}
            <a href={`mailto:${site.contact.askEmail}`} className="underline">
              {site.contact.askEmail}
            </a>
            .
          </p>
        )}

        <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto">
          {status === "sending" ? "Sending…" : "Send Question"}
        </button>
        <p className="text-xs leading-relaxed text-navy-500">
          Your question goes privately to the masjid office, which passes it
          to the Imam. We only use your details to reply.
        </p>
      </div>
    </form>
  );
}
