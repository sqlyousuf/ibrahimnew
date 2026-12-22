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
  "block text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-gold-700";
// text-base (16px) keeps iOS Safari from zooming in when a field is tapped.
const inputClass =
  "mt-1.5 block min-h-[3.25rem] w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-base text-navy-900 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20";

type Status = "idle" | "sending" | "sent" | "error";

export default function AskImamForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [whatsapp, setWhatsapp] = useState(false);
  const [joinedGroup, setJoinedGroup] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const data = { ...Object.fromEntries(new FormData(formEl).entries()), whatsapp };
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
      setJoinedGroup(whatsapp);
      setWhatsapp(false);
      setStatus("sent");
      window.scrollTo({ top: formEl.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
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
          Your question has been sent to the Imam. We&rsquo;ll reply to the
          email you gave, in sha&rsquo; Allah.
          {joinedGroup && " We’ll also add your number to the Ask the Imam WhatsApp group."}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={site.askImam.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full sm:w-auto"
          >
            Open the WhatsApp Group
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="btn-outline-navy w-full sm:w-auto"
          >
            Ask Another Question
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-5 sm:p-8">
      <div className="space-y-5">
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
            rows={5}
            placeholder="Write your question here…"
            className={`${inputClass} resize-y`}
          />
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

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="ask-name" className={labelClass}>
              Your Name
            </label>
            <input
              id="ask-name"
              name="name"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              autoCapitalize="words"
              enterKeyHint="next"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="ask-email" className={labelClass}>
              Email
            </label>
            <input
              id="ask-email"
              name="email"
              type="email"
              inputMode="email"
              required
              maxLength={200}
              autoComplete="email"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="next"
              className={inputClass}
            />
          </div>
        </div>

        {/* WhatsApp group request: one big tappable row. */}
        <label
          htmlFor="ask-whatsapp"
          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
            whatsapp ? "border-gold-500 bg-gold-50" : "border-navy-900/15 bg-white"
          }`}
        >
          <input
            id="ask-whatsapp"
            type="checkbox"
            checked={whatsapp}
            onChange={(e) => setWhatsapp(e.target.checked)}
            className="mt-0.5 h-6 w-6 shrink-0 accent-gold-600"
          />
          <span>
            <span className="block font-semibold text-navy-900">
              Add me to the Ask the Imam WhatsApp group
            </span>
            <span className="mt-0.5 block text-sm leading-relaxed text-navy-600">
              Answers to questions are shared there too.
            </span>
          </span>
        </label>

        <div>
          <label htmlFor="ask-phone" className={labelClass}>
            {whatsapp ? "WhatsApp Number" : "Phone"}{" "}
            {!whatsapp && (
              <span className="normal-case tracking-normal text-navy-500">(optional)</span>
            )}
          </label>
          <input
            id="ask-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required={whatsapp}
            maxLength={40}
            autoComplete="tel"
            placeholder={whatsapp ? "e.g. 832 555 0123" : undefined}
            enterKeyHint="send"
            className={inputClass}
          />
        </div>

        {/* Honeypot: hidden from people, filled in by spam bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="ask-website">Website</label>
          <input id="ask-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {status === "error" && error && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">
            {error} You can also email{" "}
            <a href={`mailto:${site.askImam.email}`} className="break-all underline">
              {site.askImam.email}
            </a>
            .
          </p>
        )}

        <button type="submit" disabled={status === "sending"} className="btn-primary w-full">
          {status === "sending" ? "Sending…" : "Send Question to the Imam"}
        </button>
        <p className="text-center text-xs leading-relaxed text-navy-500">
          Your question goes privately to the Imam by email. We only use your
          details to reply.
        </p>
      </div>
    </form>
  );
}
