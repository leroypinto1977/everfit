import Image from "next/image";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import { InfinityMark } from "@everfit/core/components/Logo";
import LeadForm, { BookCall } from "./LeadForm";
import { RuleIcon, TeamArt } from "./TeamArt";
import { Gallery, Video, VideoTestimonial } from "./Widgets";
import {
  MARQUEE,
  PRICE,
  SCARCITY,
  application,
  beforeAfter,
  coach,
  footer,
  hero,
  investment,
  problem,
  promise,
  roadmap,
  rules,
  stories,
  supportTeam,
  videos,
} from "./content";

/*
 * The 100Transform Challenge — EVHERFIT's 100-day program, served at 100transform.evherfit.com.
 * Built on the storefront's own design system (globals.css tokens, Exo 2 italic
 * display, indigo panels, pink accents, ∞ marks) so the two sites read as one
 * family. The page lives at /one-to-one; deploy/hostinger/100transform proxies it.
 */

/** "100Transform" lockup: the EVHERFIT ∞ mark, the program name, the parent brand. */
function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <InfinityMark className={`h-5 shrink-0 ${light ? "text-white" : "text-brand"}`} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-bold tracking-tight ${light ? "text-white" : "text-foreground"}`}>
          <span className="text-accent">100</span>Transform
        </span>
        <span className={`mt-1 text-[0.55rem] uppercase tracking-[0.35em] ${light ? "text-white/60" : "text-muted"}`}>
          by EVHERFIT
        </span>
      </span>
    </span>
  );
}

function SectionHead({
  eyebrow,
  heading,
  accent,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  heading: string;
  accent: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center" : undefined}>
      <p className={`mb-4 text-xs uppercase tracking-[0.3em] ${dark ? "text-accent-soft" : "text-accent"}`}>{eyebrow}</p>
      <h2
        className={`text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl ${
          dark ? "text-white" : "text-brand"
        }`}
      >
        {heading}
        <br />
        <span className={dark ? "text-white/60" : "text-foreground/55"}>{accent}</span>
      </h2>
    </Reveal>
  );
}

/** Pink tick used in checklists. */
const Check = () => (
  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent" aria-hidden="true">
    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12 5 5L20 7" />
    </svg>
  </span>
);

/** The ∞ bullet the storefront uses for lists. */
const Bullet = ({ dark = false }: { dark?: boolean }) => (
  <span className={`mt-px shrink-0 ${dark ? "text-accent-soft" : "text-accent"}`} aria-hidden="true">
    ∞
  </span>
);

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative overflow-hidden bg-brand py-5" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center gap-12 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-sm uppercase tracking-[0.25em] text-white/85">
            {item}
            <InfinityMark className="h-3 text-accent" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-brand to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-brand to-transparent" />
    </div>
  );
}

function Scarcity() {
  return (
    <section className="px-6 py-10 sm:py-14">
      <Reveal>
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 rounded-[2rem] border border-line bg-card px-6 py-10 text-center shadow-[0_2px_24px_rgba(43,51,125,0.06)] sm:flex-row sm:justify-between sm:px-10 sm:text-left">
          <p className="text-balance font-display text-xl font-bold leading-snug text-brand sm:text-2xl">{SCARCITY}</p>
          <BookCall className="shrink-0" />
        </div>
      </Reveal>
    </section>
  );
}

const SOCIAL_ICONS: Record<string, string> = {
  Facebook:
    "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z",
  YouTube:
    "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.08 0 12 0 12s0 3.92.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z",
  Instagram:
    "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.89 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07c-4.35.2-6.78 2.62-6.98 6.98C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z",
};

export default function TransformPage() {
  return (
    <>
      <LeadForm />

      {/* ---------- header ---------- */}
      <header className="anim-drop fixed inset-x-0 top-0 z-40 border-b border-line bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <a href="#top" aria-label="100Transform by EVHERFIT, back to top">
            <Wordmark />
          </a>
          <BookCall label="Apply now" className="px-5! py-2.5! text-sm! shadow-none!" />
        </div>
      </header>

      {/* ---------- hero ---------- */}
      <section id="top" className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-16 hidden select-none font-display text-[24rem] font-black leading-none tracking-tighter text-brand opacity-[0.045] lg:block"
        >
          100
        </div>
        <div className="animate-breathe absolute -left-40 top-1/4 h-[480px] w-[480px] scale-150 rounded-full glow text-brand/10" />
        <div className="absolute -right-32 bottom-0 h-[400px] w-[400px] scale-150 rounded-full glow text-accent/15" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div className="text-center lg:text-left">
            <p
              style={{ animationDelay: "0.08s" }}
              className="anim-rise mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-[0.65rem] uppercase tracking-[0.14em] text-brand sm:text-xs sm:tracking-[0.2em]"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              {hero.eyebrow}
            </p>
            <h1 className="font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4rem] xl:text-7xl">
              <span className="block text-foreground">
                <SplitText text={hero.heading} delay={0} />
              </span>
              <span className="relative mt-1 inline-block text-brand">
                <SplitText text={hero.headingAccent} delay={0.3} />
                <span
                  style={{ animationDelay: "0.48s" }}
                  className="anim-rule absolute -bottom-2 left-0 h-[3px] w-16 rounded-full bg-accent"
                />
              </span>
            </h1>
            <p
              style={{ animationDelay: "0.4s" }}
              className="anim-rise mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted lg:mx-0"
            >
              {hero.sub}
            </p>
            <div
              style={{ animationDelay: "0.5s" }}
              className="anim-rise mt-9 flex flex-wrap items-center justify-center gap-5 lg:justify-start"
            >
              <BookCall />
              <a href="#rules" className="group text-sm text-muted transition-colors hover:text-brand">
                See the 5 rules
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
            <ul
              style={{ animationDelay: "0.6s" }}
              className="anim-rise mt-11 flex items-center justify-center gap-7 sm:gap-10 lg:justify-start"
            >
              {hero.proof.map((p) => (
                <li key={p.label} className="text-center lg:text-left">
                  <p className="font-display text-2xl font-bold text-brand sm:text-3xl">{p.value}</p>
                  <p className="mt-1 text-[0.65rem] uppercase tracking-[0.15em] text-muted sm:text-xs">{p.label}</p>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ animationDelay: "0.15s" }} className="anim-pop relative">
            <div className="rounded-[2rem] bg-gradient-to-br from-brand to-brand-deep p-2 shadow-[0_24px_70px_rgba(43,51,125,0.3)]">
              <div className="overflow-hidden rounded-[1.6rem] [transform:translateZ(0)]">
                <Video id={hero.videoId} poster={hero.videoPoster} />
              </div>
              <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-4 text-white sm:px-5">
                <p className="font-display text-lg font-bold leading-none">{coach.name}</p>
                <p className="hidden text-[0.65rem] uppercase tracking-[0.2em] text-white/70 sm:block">Your coach · 100 days</p>
              </div>
            </div>
            <div
              style={{ animationDelay: "0.7s" }}
              className="anim-rise absolute -top-5 left-4 hidden rounded-2xl border border-line bg-card/95 px-5 py-3 shadow-[0_12px_36px_rgba(43,51,125,0.16)] sm:block lg:-left-8"
            >
              <p className="font-display text-sm font-bold text-brand">No supplements. No gym.</p>
              <p className="mt-0.5 text-xs text-muted">Just you, at home</p>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* ---------- the problem, and who it's for ---------- */}
      <section id="problem" className="relative scroll-mt-20 overflow-hidden bg-brand text-white">
        <div className="pointer-events-none absolute -right-40 top-10 w-[620px] text-white opacity-[0.06]">
          <InfinityMark className="w-full" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <SectionHead eyebrow={problem.eyebrow} heading={problem.heading} accent={problem.headingAccent} dark />
            <Reveal>
              <p className="max-w-xl text-lg leading-relaxed text-white/75">{problem.body}</p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <Reveal>
              <div className="h-full rounded-[2rem] bg-white p-8 text-foreground shadow-[0_24px_70px_rgba(0,0,0,0.25)] sm:p-10">
                <p className="text-xs uppercase tracking-[0.25em] text-accent">{problem.yesTitle}</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {problem.yes.map((y) => (
                    <li key={y} className="flex gap-3 leading-relaxed text-foreground/85">
                      <Check />
                      {y}
                    </li>
                  ))}
                </ul>
                <div className="mt-9">
                  <BookCall label="This is me — apply now" />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="h-full rounded-[2rem] border border-white/15 bg-white/5 p-8 sm:p-10">
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">{problem.noTitle}</p>
                <ul className="mt-6 space-y-4">
                  {problem.no.map((n, i) => (
                    <li key={n} className="flex gap-3 leading-relaxed text-white/70">
                      <span className="mt-0.5 shrink-0 text-white/40" aria-hidden="true">✕</span>
                      <span>
                        {n}
                        {i === problem.no.length - 1 && (
                          <>
                            {" "}
                            <a href={problem.groupHref} className="whitespace-nowrap font-semibold text-white underline decoration-accent underline-offset-4 hover:text-accent-soft">
                              See the Challenge ↗
                            </a>
                          </>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- testimonial videos ---------- */}
      <section className="bg-brand-soft/60 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead eyebrow={videos.eyebrow} heading={videos.heading} accent={videos.headingAccent} />
          <ul className="-mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
            {videos.items.map((v, i) => (
              <li key={v.id} className="shrink-0 basis-[62%] snap-start sm:basis-[38%] lg:basis-auto">
                <Reveal delay={i * 0.08}>
                  <VideoTestimonial id={v.id} poster={v.poster} name={v.name} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- the promise: stronger body, disciplined mind, healthier lifestyle ---------- */}
      <section id="promise" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20 sm:py-28">
        <SectionHead eyebrow={promise.eyebrow} heading={promise.heading} accent={promise.headingAccent} />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {promise.pillars.map((p, i) => {
            const last = i === promise.pillars.length - 1;
            return (
              <Reveal key={p.title} delay={i * 0.12}>
                <div
                  className={`relative h-full overflow-hidden rounded-[2rem] p-8 sm:p-9 ${
                    last
                      ? "bg-brand text-white shadow-[0_24px_70px_rgba(43,51,125,0.35)]"
                      : "border border-line bg-card shadow-[0_2px_24px_rgba(43,51,125,0.06)]"
                  }`}
                >
                  {last && (
                    <div className="pointer-events-none absolute -right-16 -top-10 w-64 text-white opacity-[0.08]">
                      <InfinityMark className="w-full" />
                    </div>
                  )}
                  <p className={`relative font-display text-6xl font-black ${last ? "text-white/25" : "text-brand/10"}`}>0{i + 1}</p>
                  <h3 className={`relative mt-4 font-display text-3xl font-bold ${last ? "text-white" : "text-brand"}`}>{p.title}</h3>
                  <p className={`relative mt-3 leading-relaxed ${last ? "text-white/80" : "text-muted"}`}>{p.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16">
          <h3 className="font-display text-2xl font-bold text-brand sm:text-3xl">{promise.compareHeading}</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-[2rem] border border-line bg-card p-8 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">{promise.them}</p>
              <ul className="mt-6 space-y-4">
                {promise.rows.map((r) => (
                  <li key={r.them} className="flex items-start gap-3 text-muted">
                    <span className="mt-0.5 text-foreground/30" aria-hidden="true">✕</span>
                    <span className="line-through decoration-foreground/20">{r.them}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[2rem] bg-gradient-to-br from-brand to-brand-deep p-8 text-white shadow-[0_24px_70px_rgba(43,51,125,0.3)] sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-soft">{promise.us}</p>
              <ul className="mt-6 space-y-4">
                {promise.rows.map((r) => (
                  <li key={r.us} className="flex items-start gap-3 font-medium">
                    <Bullet dark />
                    {r.us}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- coach ---------- */}
      <section className="bg-brand-soft/60 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl px-6 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto max-w-md">
              <div className="relative aspect-[635/683] overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand to-brand-deep shadow-[0_24px_70px_rgba(43,51,125,0.3)]">
                <Image
                  src={coach.photo}
                  alt="Manjula Narayanan, founder of EVHERFIT"
                  fill
                  sizes="(max-width: 1024px) 90vw, 450px"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/85 via-brand-deep/30 to-transparent p-7 pt-16">
                  <p className="font-display text-2xl font-bold leading-none text-white">{coach.name}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.25em] text-white/75">{coach.title}</p>
                </div>
              </div>
              <div className="absolute -right-3 top-8 hidden max-w-[13rem] rounded-2xl border border-line bg-card/95 px-5 py-3 shadow-[0_12px_36px_rgba(43,51,125,0.16)] sm:block lg:-right-10">
                <p className="font-display text-sm font-bold leading-snug text-brand">{coach.badge}</p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow={coach.eyebrow} heading="Led by Manjula," accent="every step of the way." />
            <Reveal>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{coach.bio}</p>
            </Reveal>
            <div className="mt-10 grid max-w-xl grid-cols-2 gap-4">
              {coach.achievements.map((a, i) => (
                <Reveal key={a.label} delay={i * 0.1}>
                  <div className="rounded-2xl border border-line bg-card px-4 py-6 text-center">
                    <p className="font-display text-3xl font-bold text-brand lg:text-4xl">{a.value}</p>
                    <p className="mt-2 text-[0.65rem] uppercase tracking-[0.15em] text-muted sm:text-xs">{a.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- stories ---------- */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead eyebrow={stories.eyebrow} heading={stories.heading} accent={stories.headingAccent} />
        </div>
        <Reveal className="mt-10">
          <Gallery images={stories.screenshots} alt="Client WhatsApp messages" variant="screenshot" reverse />
        </Reveal>
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mt-14">
            <div className="rounded-[2rem] border border-line bg-card p-8 shadow-[0_2px_24px_rgba(43,51,125,0.06)] sm:p-11">
              <h3 className="text-balance font-display text-3xl font-bold leading-tight tracking-tight text-brand sm:text-4xl">
                {stories.resultsHeading} <span className="text-foreground/55">{stories.resultsAccent}</span>
              </h3>
              <ul className="mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2">
                {stories.results.map((r) => (
                  <li key={r} className="flex gap-3 leading-relaxed text-foreground/80">
                    <Bullet />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- the 100-day roadmap ---------- */}
      <section className="relative overflow-hidden bg-brand text-white">
        <div className="pointer-events-none absolute -left-40 bottom-0 w-[620px] text-white opacity-[0.06]">
          <InfinityMark className="w-full" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <SectionHead eyebrow={roadmap.eyebrow} heading={roadmap.heading} accent={roadmap.headingAccent} dark />
          <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.phases.map((s, i) => {
              const last = i === roadmap.phases.length - 1;
              return (
                <Reveal key={s.when} delay={i * 0.12}>
                  <li
                    className={`flex h-full flex-col rounded-[2rem] p-7 sm:p-8 ${
                      last ? "bg-white text-foreground shadow-[0_24px_70px_rgba(0,0,0,0.25)]" : "border border-white/15 bg-white/5"
                    }`}
                  >
                    <span
                      className={`w-fit rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${
                        last ? "bg-accent-soft text-accent" : "bg-white/15 text-white"
                      }`}
                    >
                      {s.when}
                    </span>
                    <h3 className={`mt-6 font-display text-2xl font-bold leading-snug ${last ? "text-brand" : "text-white"}`}>{s.title}</h3>
                    <p className={`mt-3 leading-relaxed ${last ? "text-muted" : "text-white/70"}`}>{s.body}</p>
                  </li>
                </Reveal>
              );
            })}
          </ol>
          <Reveal delay={0.2}>
            <div className="mt-10 flex items-center justify-center gap-3 text-center">
              <InfinityMark className="h-4 shrink-0 text-accent" />
              <p className="font-display text-lg font-bold text-white/85">{roadmap.finisher}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- the five rules ---------- */}
      <section id="rules" className="relative scroll-mt-20 overflow-hidden">
        <div className="absolute right-0 top-0 h-[360px] w-[520px] scale-150 rounded-full glow text-accent/10" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <SectionHead eyebrow={rules.eyebrow} heading={rules.heading} accent={rules.headingAccent} />
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {rules.items.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08}>
                <li className="flex h-full flex-col rounded-[2rem] border border-line bg-card p-7 shadow-[0_2px_24px_rgba(43,51,125,0.06)] transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_60px_rgba(43,51,125,0.14)]">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white">
                    <RuleIcon name={r.icon} className="h-7 w-7" />
                  </span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-accent">Rule 0{i + 1}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-brand">{r.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{r.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.2}>
            <div className="mt-14 flex flex-col items-center gap-8 text-center">
              <p className="max-w-2xl text-balance font-display text-xl font-bold leading-snug text-brand sm:text-2xl">{rules.closing}</p>
              <BookCall />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- before & after ---------- */}
      <section id="results" className="scroll-mt-20 bg-brand-soft/60 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead eyebrow={beforeAfter.eyebrow} heading={beforeAfter.heading} accent={beforeAfter.headingAccent} />
        </div>
        <Reveal className="mt-10">
          <Gallery images={beforeAfter.images} alt="Client transformation, before and after" />
        </Reveal>
      </section>

      <Scarcity />

      {/* ---------- support team ---------- */}
      <section className="bg-brand-soft/60 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <SectionHead eyebrow={supportTeam.eyebrow} heading={supportTeam.heading} accent={supportTeam.headingAccent} />
            <Reveal>
              <p className="max-w-xl text-lg leading-relaxed text-muted">{supportTeam.blurb}</p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {supportTeam.members.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.1}>
                <div className="group h-full overflow-hidden rounded-[2rem] border border-line bg-card p-3 shadow-[0_2px_24px_rgba(43,51,125,0.06)] transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_60px_rgba(43,51,125,0.14)]">
                  <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-brand-soft to-accent-soft/70 px-4 pb-2 pt-6">
                    <span className="absolute left-4 top-4 font-display text-sm font-bold text-brand/40">0{i + 1}</span>
                    <TeamArt name={m.art} className="mx-auto w-full max-w-[240px] transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="px-4 pb-5 pt-6">
                    <h3 className="font-display text-xl font-bold text-brand">{m.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{m.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- what's included, the investment and the guarantee ---------- */}
      <section id="investment" className="mx-auto max-w-7xl scroll-mt-20 px-6 pb-20 sm:pb-28">
        <SectionHead eyebrow={investment.eyebrow} heading={investment.heading} accent={investment.headingAccent} />
        <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <ul className="grid h-full gap-x-8 gap-y-5 rounded-[2rem] border border-line bg-card p-8 shadow-[0_2px_24px_rgba(43,51,125,0.06)] sm:grid-cols-2 sm:p-10">
              {investment.includes.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-foreground/85">
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand to-brand-deep p-8 text-white shadow-[0_24px_70px_rgba(43,51,125,0.35)] sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-12 w-72 text-white opacity-[0.08]">
                <InfinityMark className="w-full" />
              </div>
              <p className="relative text-xs uppercase tracking-[0.25em] text-accent-soft">{investment.priceLabel}</p>
              <p className="relative mt-4 font-display text-6xl font-black leading-none sm:text-7xl">{PRICE.amount}</p>
              <p className="relative mt-3 text-white/75">
                That’s just <span className="font-semibold text-white">{PRICE.perDay} a day</span> for 100 days of one-to-one coaching.
              </p>
              <div className="relative mt-auto pt-9">
                <BookCall className="w-full bg-white! text-brand! shadow-none!" />
                <p className="mt-4 text-center text-sm text-white/70">{SCARCITY}</p>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-6">
          <div className="flex flex-col gap-5 rounded-[2rem] border border-accent/25 bg-accent-soft/50 p-8 sm:flex-row sm:items-center sm:gap-7 sm:p-10">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-accent shadow-[0_8px_24px_rgba(229,108,165,0.2)]">
              <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2.5 4 5.5v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10v-6z" />
                <path d="m8.5 12 2.5 2.5 4.5-5" />
              </svg>
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold text-brand">{investment.guaranteeTitle}</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-foreground/80">{investment.guarantee}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- application ---------- */}
      <section className="px-6 pb-20 sm:pb-28">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand to-brand-deep px-6 py-16 text-center text-white shadow-[0_24px_70px_rgba(43,51,125,0.35)] sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -right-24 -top-16 w-[520px] text-white opacity-[0.07]">
              <InfinityMark className="w-full" />
            </div>
            <div className="absolute -left-24 bottom-0 h-[360px] w-[360px] scale-150 rounded-full glow text-accent/25" />
            <h2 className="relative mx-auto max-w-3xl text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              {application.heading} <span className="text-white/60">{application.headingAccent}</span>
            </h2>
            <p className="relative mx-auto mt-6 max-w-xl text-lg text-white/75">{application.body}</p>
            <div className="relative mt-10 flex justify-center">
              <BookCall className="bg-white! text-brand! shadow-none!" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- footer ---------- */}
      <footer className="border-t border-line bg-card">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-12 md:flex-row md:justify-between">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <Wordmark />
            <p className="text-[0.6rem] uppercase tracking-[0.45em] text-muted">Be the woman</p>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            {footer.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-muted transition hover:text-brand">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex items-center gap-3">
            {footer.socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-brand transition hover:border-brand hover:bg-brand hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d={SOCIAL_ICONS[s.name]} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t border-line py-5 text-center text-xs text-muted">
          © {new Date().getFullYear()} EVHERFIT. All rights reserved.
        </p>
      </footer>
    </>
  );
}
