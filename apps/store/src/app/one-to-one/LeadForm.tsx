"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { COUNTRIES, countryFor, detectCountry, formatPhone, type Country } from "./countries";
import { CTA, STEPS, type Field } from "./content";

const DIALOG_ID = "lead-dialog";
const STORAGE_KEY = "evherfit-lead";
const OTHER = "Other";
const LAST = STEPS.length - 1;
const FIELDS = STEPS.flatMap((s) => s.fields);
const PHONE_FIELD = FIELDS.find((f) => f.type === "tel")!;

export const CTA_CLASS =
  "inline-flex items-center justify-center rounded-full bg-brand px-8 py-4 text-center font-display text-base font-bold text-white shadow-[0_12px_36px_rgba(43,51,125,0.28)] transition hover:-translate-y-0.5 hover:brightness-110 sm:text-lg";

/** False during SSR and hydration, true after — for values only the browser knows, without a setState-in-effect. */
const noop = () => () => {};
const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

function storedApplication(): { ref: string } | null {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
  } catch {
    return null;
  }
}

const openDialog = () => (document.getElementById(DIALOG_ID) as HTMLDialogElement).showModal();

export function BookCall({ label = CTA, className = "" }: { label?: string; className?: string }) {
  return (
    <button type="button" onClick={openDialog} className={`${CTA_CLASS} ${className}`}>
      {label}
    </button>
  );
}

const invalidPhone = (c: Country) =>
  `Please enter a valid ${c.name} WhatsApp number${c.min === c.max ? ` (${c.min} digits)` : ""}.`;

/** The answer as the team should read it: joined checkboxes, formatted phone, "Other" text. */
function answer(data: FormData, f: Field): string {
  if (f.type === "checkbox") return data.getAll(f.id).join(", ");
  if (f.type === "tel") return formatPhone(countryFor(data.get(`${f.id}_country`) as string), String(data.get(f.id) ?? "")) ?? "";
  const v = String(data.get(f.id) ?? "").trim();
  return v === OTHER ? String(data.get(`${f.id}_other`) ?? "").trim() || OTHER : v;
}

// No 0/1/I/O, so a reference read aloud over the phone can't be misheard.
const REF_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const newRef = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => REF_CHARS[b % 32]).join("");

/** Native validation for one step; checkbox groups and the phone number get custom messages first. */
function validateStep(form: HTMLFormElement, step: number): boolean {
  const data = new FormData(form);
  for (const f of STEPS[step].fields) {
    if (f.type === "checkbox" && !data.has(f.id)) {
      ((form.elements.namedItem(f.id) as RadioNodeList)[0] as HTMLInputElement).setCustomValidity(
        "Please select at least one option.",
      );
    }
    if (f.type === "tel") {
      const input = form.elements.namedItem(f.id) as HTMLInputElement;
      const country = countryFor(data.get(`${f.id}_country`) as string);
      input.setCustomValidity(!input.value || formatPhone(country, input.value) ? "" : invalidPhone(country));
    }
  }
  return [...form.querySelectorAll<HTMLInputElement>(`[data-step="${step}"] input`)].every((i) => i.reportValidity());
}

const LABEL = "text-[0.95rem] font-semibold leading-snug";
const INPUT =
  "min-h-[52px] w-full rounded-xl border border-line bg-card px-4 text-base text-foreground outline-none transition placeholder:text-muted/60 focus:border-brand focus:ring-4 focus:ring-brand/10";
const OPTION =
  "flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl border border-line bg-card px-4 py-3 text-sm leading-snug transition hover:border-brand/40 has-[:checked]:border-brand has-[:checked]:bg-brand-soft has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand/15";

function PhoneInput({ f }: { f: Field }) {
  // India on the server and first paint; the visitor's own country once we can read their clock.
  const mounted = useMounted();
  const [picked, setIso] = useState<string | null>(null);
  const iso = picked ?? (mounted ? detectCountry() : "IN");
  const country = countryFor(iso);

  return (
    <div className="flex flex-col gap-2 sm:col-span-2">
      <label htmlFor={f.id} className={LABEL}>
        {f.label}
      </label>
      <div className="flex gap-2">
        <div className="relative flex min-h-[52px] shrink-0 items-center gap-1.5 rounded-xl border border-line bg-card px-3 text-base text-foreground transition focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10">
          <span aria-hidden="true">
            {country.flag} +{country.code}
          </span>
          <svg viewBox="0 0 20 20" className="h-4 w-4 text-muted" aria-hidden="true">
            <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <select
            name={`${f.id}_country`}
            value={iso}
            onChange={(e) => setIso(e.target.value)}
            aria-label="Country code"
            className="absolute inset-0 cursor-pointer text-foreground opacity-0"
          >
            {COUNTRIES.map((c) => (
              <option key={c.iso} value={c.iso}>
                {c.flag} {c.name} (+{c.code})
              </option>
            ))}
          </select>
        </div>
        <input
          id={f.id}
          name={f.id}
          type="tel"
          required
          className={INPUT}
          autoComplete={f.autoComplete}
          placeholder={f.placeholder}
        />
      </div>
    </div>
  );
}

function FieldInput({ f }: { f: Field }) {
  if (f.type === "tel") return <PhoneInput f={f} />;

  if (!f.options) {
    return (
      <div className={`flex flex-col gap-2 ${f.half ? "" : "sm:col-span-2"}`}>
        <label htmlFor={f.id} className={LABEL}>
          {f.label}
        </label>
        <input
          id={f.id}
          name={f.id}
          type={f.type}
          required
          className={INPUT}
          autoComplete={f.autoComplete}
          placeholder={f.placeholder}
          min={f.min}
          max={f.max}
        />
      </div>
    );
  }

  // Ticking any box clears the "select at least one" message set on the first.
  const clearGroup = (e: React.ChangeEvent<HTMLInputElement>) =>
    (e.currentTarget.form!.elements.namedItem(f.id) as RadioNodeList).forEach((el) =>
      (el as HTMLInputElement).setCustomValidity(""),
    );

  return (
    <fieldset className="group flex flex-col gap-2.5 sm:col-span-2">
      <legend className={`${LABEL} mb-3`}>
        {f.label}
        {f.hint && <span className="mt-1 block text-xs font-normal text-muted">{f.hint}</span>}
      </legend>
      {[...f.options, ...(f.other ? [OTHER] : [])].map((o) => (
        <label key={o} className={OPTION}>
          <input
            type={f.type}
            name={f.id}
            value={o}
            required={f.type === "radio"}
            onChange={f.type === "checkbox" ? clearGroup : undefined}
            className="h-[18px] w-[18px] shrink-0 accent-brand outline-none"
          />
          {o}
        </label>
      ))}
      {f.other && (
        <input
          name={`${f.id}_other`}
          aria-label={`${f.label} (other)`}
          placeholder="Tell us more"
          className={`${INPUT} hidden group-has-[[value=Other]:checked]:block`}
        />
      )}
    </fieldset>
  );
}

function Submitted({ refCode, onReset }: { refCode: string; onReset: () => void }) {
  return (
    <div role="status" className="flex flex-1 flex-col items-center justify-center gap-5 px-5 py-12 text-center">
      <svg viewBox="0 0 24 24" className="h-20 w-20 animate-pop motion-reduce:animate-none" aria-hidden="true">
        <circle cx="12" cy="12" r="12" className="fill-brand" />
        <path
          d="M7 12.5l3.2 3.2L17 9"
          pathLength={1}
          className="animate-draw fill-none stroke-white [stroke-dasharray:1] [stroke-dashoffset:1] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.2] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
        />
      </svg>
      <h3 className="font-display text-2xl font-bold italic leading-tight text-foreground sm:text-3xl">
        Application <span className="text-brand">submitted</span>
      </h3>
      <p className="rounded-full border border-line bg-card px-4 py-1.5 text-sm font-semibold">
        Reference <span className="text-brand">#{refCode}</span>
      </p>
      <p className="max-w-md text-base leading-relaxed text-muted">
        We&apos;ve received your answers. Our team will review them and connect with you regarding the next step.
      </p>
      <button type="button" onClick={onReset} className="text-sm text-muted underline hover:text-brand">
        Submit another application
      </button>
    </div>
  );
}

/** The 4-step application in a modal <dialog>. Posts to /api/leads, which saves the lead and emails the team. */
export default function LeadForm() {
  const dialog = useRef<HTMLDialogElement>(null);
  // A returning visitor who already applied sees their reference, not a blank form.
  const mounted = useMounted();
  const [chosen, setSent] = useState<{ ref: string } | null | undefined>(undefined);
  const sent = chosen !== undefined ? chosen : mounted ? storedApplication() : null;
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  // One reference per application, kept across retries so a resend can't create a duplicate lead.
  const pendingRef = useRef<string | null>(null);

  useEffect(() => {
    const el = dialog.current!;
    el.querySelector<HTMLElement>(`[data-step="${step}"] h3`)?.focus({ preventScroll: true });
    el.scrollTop = 0;
  }, [step]);

  const remember = (v: { ref: string } | null) => {
    try {
      if (v) localStorage.setItem(STORAGE_KEY, JSON.stringify(v));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setSent(v);
  };

  async function submit(form: HTMLFormElement) {
    const data = new FormData(form);
    const ref = (pendingRef.current ??= newRef());
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        body: JSON.stringify({
          ref,
          source: "one-to-one",
          name: answer(data, FIELDS[0]),
          phone: answer(data, PHONE_FIELD),
          email: data.get("email"),
          answers: FIELDS.map((f) => ({ id: f.id, label: f.label, value: answer(data, f) })),
        }),
      });
      if (!res.ok) throw new Error(`lead endpoint answered ${res.status}`);
    } catch {
      setStatus("failed");
      return;
    }
    pendingRef.current = null;
    setStatus("idle");
    setStep(0);
    remember({ ref });
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending" || !validateStep(e.currentTarget, step)) return;
    if (step < LAST) setStep(step + 1);
    else submit(e.currentTarget);
  }

  return (
    <dialog
      id={DIALOG_ID}
      ref={dialog}
      aria-labelledby="lead-dialog-title"
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-background p-0 text-foreground backdrop:bg-brand-deep/60 backdrop:backdrop-blur-sm sm:m-auto sm:h-auto sm:max-h-[90dvh] sm:max-w-2xl sm:rounded-[2rem] sm:border sm:border-line sm:shadow-[0_40px_120px_rgba(35,42,104,0.35)]"
    >
      <div className="flex min-h-full flex-col">
        <div className="sticky top-0 z-10 bg-background/95 px-5 pb-3 pt-4 backdrop-blur sm:px-7">
          <div className="flex items-center justify-between gap-4">
            <h2 id="lead-dialog-title" className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
              100Transform application
            </h2>
            <button
              type="button"
              onClick={() => dialog.current!.close()}
              aria-label="Close"
              className="-mr-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-2xl leading-none text-muted transition hover:bg-brand-soft hover:text-brand"
            >
              ×
            </button>
          </div>
          {!sent && (
            <div
              className="mt-2 flex gap-1.5"
              role="progressbar"
              aria-label="Application progress"
              aria-valuemin={1}
              aria-valuemax={STEPS.length}
              aria-valuenow={step + 1}
            >
              {STEPS.map((s, i) => (
                <span
                  key={s.accent}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i <= step ? "bg-brand" : "bg-brand/10"}`}
                />
              ))}
            </div>
          )}
        </div>

        {sent ? (
          <Submitted refCode={sent.ref} onReset={() => remember(null)} />
        ) : (
          <form noValidate onSubmit={onSubmit} className="flex flex-1 flex-col">
            <div className="flex-1 px-5 pb-8 pt-4 sm:px-7">
              {STEPS.map((s, i) => (
                <div key={s.accent} data-step={i} hidden={i !== step} className="animate-step motion-reduce:animate-none">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    Step {i + 1} of {STEPS.length}
                  </p>
                  <h3 tabIndex={-1} className="mt-2 font-display text-3xl font-bold italic leading-tight text-foreground outline-none">
                    {s.title} <span className="text-brand">{s.accent}</span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.blurb}</p>
                  <div className="mt-6 grid gap-x-4 gap-y-7 sm:grid-cols-2">
                    {s.fields.map((f) => (
                      <FieldInput key={f.id} f={f} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="sticky bottom-0 border-t border-line bg-background/95 px-5 py-4 backdrop-blur sm:px-7">
              {status === "failed" && (
                <p role="alert" className="mb-3 rounded-xl border border-accent/40 bg-accent-soft px-4 py-3 text-sm">
                  Your application wasn&apos;t sent. Check your connection and press Submit again — your answers are still
                  here.
                </p>
              )}
              <div className="flex items-center gap-3">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    disabled={status === "sending"}
                    className="rounded-full px-5 py-4 font-display text-sm font-bold text-muted transition hover:text-brand disabled:opacity-50"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`${CTA_CLASS} flex-1 px-4! text-sm! disabled:opacity-70 sm:text-base!`}
                >
                  {step < LAST ? "Continue" : status === "sending" ? "Submitting…" : "Submit application"}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
