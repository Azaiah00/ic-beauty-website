"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { submitForm, formToObject, FormError } from "@/lib/forms";
import { Input, Textarea, Honeypot } from "@/components/forms/Field";
import { CHECKIN_FORM, STAGES, RATINGS, REFLECTIONS } from "@/lib/circleCheckin";

const SCALE = Array.from({ length: 10 }, (_, i) => String(i + 1));

/** One 1-10 rating: ten tap targets in a row, a real radio group underneath for keyboards and screen readers. */
function Rating({ n, name, q }: { n: number; name: string; q: string }) {
  return (
    <div className="border-t border-plum-800/10 pt-5 first:border-t-0 first:pt-0">
    <fieldset>
      <legend className="flex gap-3 text-[1rem] leading-snug text-plum-900">
        <span className="font-display text-[1.15rem] leading-none text-amethyst">{n}.</span>
        <span>{q}</span>
      </legend>
      <div className="mt-3.5 grid grid-cols-10 gap-1 sm:gap-1.5">
        {SCALE.map((v, i) => (
          <label key={v} className="relative">
            <input type="radio" name={name} value={v} required={i === 0} className="peer sr-only" />
            <span className="flex aspect-square cursor-pointer select-none items-center justify-center rounded-full border border-plum-800/15 bg-white text-[0.9rem] font-medium text-plum-800 transition hover:border-amethyst/60 peer-checked:border-amethyst peer-checked:bg-amethyst peer-checked:text-bone peer-checked:shadow-[0_8px_18px_-8px_rgba(110,63,134,0.7)] peer-focus-visible:ring-2 peer-focus-visible:ring-amethyst/40 sm:text-[0.95rem]">
              {v}
            </span>
          </label>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[0.72rem] uppercase tracking-[0.12em] text-plum-700/80">
        <span>Not at all</span>
        <span>Completely</span>
      </div>
    </fieldset>
    </div>
  );
}

export function CircleCheckInForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ first: string; stage: string; scores: [string, string][] } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = formToObject(form);
    if (data["bot-field"]) return;
    setStatus("sending");
    try {
      await submitForm(CHECKIN_FORM, data);
      setResult({ first: (data.name || "").trim().split(/\s+/)[0], stage: data["check-in"], scores: RATINGS.map((r) => [r.short, data[r.key]]) });
      setStatus("sent");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof FormError ? err.message : "");
      setStatus("error");
    }
  }

  if (status === "sent" && result) {
    return (
      <div className="text-center">
        <CheckCircle2 className="mx-auto h-11 w-11 text-amethyst" aria-hidden="true" />
        <h2 className="mt-5 text-[clamp(1.9rem,1.4rem+2vw,2.6rem)] leading-tight text-plum-900">
          Thank you{result.first ? `, ${result.first}` : ""}. <span className="italic-accent text-amethyst">I see you.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[1.02rem] text-plum-700">Your {result.stage === "Day 90" ? "Day 90" : "starting"} check-in is saved. A copy of your scores is on its way to your inbox.</p>
        <dl className="mx-auto mt-8 grid max-w-sm gap-2 text-left">
          {result.scores.map(([k, v]) => (
            <div key={k} className="flex items-center gap-4 rounded-2xl bg-sand/70 px-5 py-3">
              <dt className="flex-1 text-[0.78rem] uppercase tracking-[0.12em] text-plum-700">{k}</dt>
              <dd className="font-display text-[1.6rem] leading-none text-plum-900">{v}<span className="text-[0.95rem] text-plum-700">/10</span></dd>
              <span className="relative h-1.5 w-20 overflow-hidden rounded-full bg-plum-800/10" aria-hidden="true"><span className="absolute inset-y-0 left-0 rounded-full bg-amethyst" style={{ width: `${Number(v) * 10}%` }} /></span>
            </div>
          ))}
        </dl>
        <p className="mx-auto mt-8 max-w-md text-[0.95rem] italic text-plum-700">
          {result.stage === "Day 90" ? "Look back at where you started. That growth is yours." : "Hold on to these numbers. At Day 90, we'll look back at how far you've come."}
        </p>
        <p className="mt-6 text-[0.85rem] text-plum-700/80">You can close this page and head back to the Circle.</p>
      </div>
    );
  }

  return (
    <form name={CHECKIN_FORM} onSubmit={onSubmit} className="grid gap-9">
      <Honeypot />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Your name" name="name" required autoComplete="name" />
        <Input label="Email" name="email" type="email" required autoComplete="email" hint="Same one you use in the Circle" />
      </div>

      <fieldset>
        <legend className="mb-3 text-[0.88rem] font-medium text-plum-800">
          This check-in is <span aria-hidden="true" className="text-brass">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {STAGES.map((s, i) => (
            <label key={s} className="relative">
              <input type="radio" name="check-in" value={s} required={i === 0} className="peer sr-only" />
              <span className="flex min-h-[3.4rem] cursor-pointer items-center justify-center rounded-xl border border-plum-800/15 bg-white px-3 text-center text-[0.95rem] font-medium text-plum-900 transition hover:border-amethyst/50 peer-checked:border-amethyst peer-checked:bg-amethyst/[0.07] peer-checked:ring-1 peer-checked:ring-amethyst peer-focus-visible:ring-2 peer-focus-visible:ring-amethyst/40">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <section className="grid gap-6">
        <div>
          <p className="eyebrow text-amethyst">Part one</p>
          <h2 className="mt-2 text-[1.75rem] leading-tight text-plum-900">Rate yourself from 1 to 10</h2>
          <p className="mt-1.5 text-[0.9rem] text-plum-700">1 = Not at all &nbsp;·&nbsp; 10 = Completely</p>
        </div>
        {RATINGS.map((r, i) => <Rating key={r.key} n={i + 1} name={r.key} q={r.q} />)}
      </section>

      <section className="grid gap-6">
        <div>
          <p className="eyebrow text-amethyst">Part two</p>
          <h2 className="mt-2 text-[1.75rem] leading-tight text-plum-900">Three personal reflections</h2>
          <p className="mt-1.5 text-[0.9rem] text-plum-700">A few honest words are enough. There are no right or wrong answers.</p>
        </div>
        {REFLECTIONS.map((r, i) => (
          <Textarea key={r.key} label={`${RATINGS.length + i + 1}. ${r.q}`} name={r.key} required rows={3} />
        ))}
      </section>

      <div className="grid gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-[3.5rem] w-full items-center justify-center gap-3 rounded-pill bg-amethyst px-6 font-sans text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-bone shadow-[0_12px_30px_rgba(110,63,134,0.3)] transition hover:bg-plum-800 disabled:opacity-60"
        >
          {status === "sending" ? "Saving your check-in…" : "Submit my check-in"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
        <p className="text-center text-[0.78rem] text-plum-700">Only Iisha sees your answers.</p>
        <div aria-live="polite">
          {status === "error" && (
            <p className="flex items-start justify-center gap-2 text-center text-[0.92rem] text-[#b4533c]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              {error || "Something went wrong. Please try again, or email icbeautyinyou@gmail.com."}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
