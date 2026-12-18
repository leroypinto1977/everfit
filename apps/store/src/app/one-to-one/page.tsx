import Image from "next/image";
import LeadForm, { BookCall } from "./LeadForm";
import { Gallery, Video } from "./Widgets";
import {
  SCARCITY,
  beforeAfter,
  coach,
  footer,
  hero,
  startNow,
  stories,
  supportTeam,
  whyChoose,
} from "./content";

/** Renders "plain ~accented~ plain", the accent in cyan. */
function Accent({ children }: { children: string }) {
  return children.split("~").map((part, i) => (i % 2 ? <span key={i} className="text-cyan">{part}</span> : part));
}

function Heading({ children }: { children: string }) {
  return (
    <h2 className="text-balance text-center text-3xl font-extrabold leading-tight sm:text-4xl md:text-[2.75rem]">
      <Accent>{children}</Accent>
    </h2>
  );
}

const Check = () => (
  <svg viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0 fill-cyan" aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.2 14.6-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4-7 7z" />
  </svg>
);

function Scarcity() {
  return (
    <section className="px-5 py-14">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 text-center">
        <h2 className="text-balance text-xl font-bold leading-snug sm:text-2xl md:text-3xl">{SCARCITY}</h2>
        <BookCall />
      </div>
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

const LEGAL_PAGES: Record<string, string> = {
  "Privacy Policy": "/privacy",
  "Terms & Conditions": "/terms",
  "Refund policy": "/refunds",
};

export default function OneToOnePage() {
  return (
    <>
      <LeadForm />

      <section
        className="relative bg-cover bg-center px-5 pb-16 pt-12"
        style={{ backgroundImage: `url(${hero.background})` }}
      >
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center">
          <Image src={hero.logo} alt="EVHERFIT" width={100} height={53} priority className="h-12 w-auto" />
          <h1 className="text-balance text-2xl font-bold leading-[1.2] sm:text-3xl md:text-4xl">{hero.heading}</h1>
          <p className="max-w-4xl text-balance text-3xl font-extrabold leading-[1.15] sm:text-4xl md:text-5xl">
            {hero.promise}
            <span className="mt-2 block text-cyan">{hero.promiseAccent}</span>
          </p>
          <div className="w-full max-w-3xl overflow-hidden rounded-xl border-2 border-cyan">
            <Video id={hero.videoId} poster={hero.videoPoster} />
          </div>
          <BookCall />
          <h2 className="text-balance pt-2 text-2xl font-bold sm:text-3xl">{hero.actionTitle}</h2>
          <div className="w-full max-w-xl">
            <h2 className="rounded-t-xl bg-cyan px-5 py-2 text-xl font-bold sm:text-2xl">{hero.guaranteeTitle}</h2>
            <div className="rounded-b-xl border-2 border-t-0 border-cyan px-6 py-6">
              <ul className="mx-auto w-fit space-y-3 text-left">
                {hero.guarantees.map((g) => (
                  <li key={g} className="flex items-start gap-3 text-base sm:text-lg">
                    <Check />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Proof first: real transformations straight after the promise. */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <Heading>{beforeAfter.heading}</Heading>
          <div className="mt-12">
            <Gallery images={beforeAfter.images} alt="Client transformation, before and after" />
          </div>
        </div>
      </section>

      <Scarcity />

      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <Heading>{coach.sectionHeading}</Heading>
          <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
            <Image
              src={coach.photo}
              alt="Manjula Narayanan"
              width={635}
              height={683}
              className="mx-auto w-full max-w-md rounded-xl object-cover"
            />
            <div className="text-center md:text-left">
              <h3 className="text-balance text-2xl font-extrabold leading-snug sm:text-3xl">
                <Accent>{coach.name}</Accent>
              </h3>
              <p className="mt-8 text-xl font-bold text-cyan">{coach.achievementsLabel}</p>
              <ul className="mx-auto mt-5 w-fit space-y-5 text-left md:mx-0">
                {coach.achievements.map((a) => (
                  <li key={a.text} className="flex items-center gap-4">
                    <Image src={a.img} alt="" width={48} height={48} className="h-12 w-12 shrink-0 object-contain" />
                    <span className="text-base font-semibold sm:text-lg">{a.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl text-center">
          <Heading>{supportTeam.heading}</Heading>
          <div className="mx-auto mt-6 h-1 w-24 rounded bg-cyan" />
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">{supportTeam.blurb}</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {supportTeam.members.map((m) => (
              <div key={m.title} className="flex flex-col items-center gap-4 rounded-xl bg-card p-8">
                <Image src={m.img} alt="" width={96} height={96} className="h-24 w-24 object-contain" />
                <h3 className="text-xl font-bold">{m.title}</h3>
                <p className="text-sm text-muted">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <Heading>{whyChoose.heading}</Heading>
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {whyChoose.cards.map((c) => (
              <div
                key={c.title}
                className="flex w-full flex-col items-center gap-4 rounded-xl bg-card p-8 text-center sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
              >
                <Image src={c.img} alt="" width={80} height={80} className="h-20 w-20 object-contain" />
                <h3 className="text-lg font-bold leading-snug">{c.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-band px-5 py-14">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 text-center">
          <h2 className="text-balance text-2xl font-extrabold leading-snug sm:text-3xl md:text-4xl">{startNow.heading}</h2>
          <BookCall label={startNow.cta} />
        </div>
      </section>

      {/* Testimonials as the clients actually sent them, with the results they talk about. */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <Heading>{stories.heading}</Heading>
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
            <div className="grid gap-5 sm:grid-cols-2">
              {stories.screenshots.map((shot) => (
                <a
                  key={shot.src}
                  href={shot.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-auto block w-full max-w-xs overflow-hidden rounded-2xl border-2 border-cyan/60 shadow-lg transition hover:border-cyan"
                >
                  <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} className="w-full" />
                </a>
              ))}
            </div>
            <div className="rounded-xl bg-card p-7 sm:p-9">
              <h3 className="text-balance text-center text-2xl font-extrabold leading-tight sm:text-3xl">
                <Accent>{stories.resultsHeading}</Accent>
              </h3>
              <ul className="mx-auto mt-8 w-fit space-y-4">
                {stories.results.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-base sm:text-lg">
                    <Check />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Scarcity />

      <footer className="px-5 pb-10 pt-14">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
          <Image src={hero.logo} alt="EVHERFIT" width={100} height={53} className="h-12 w-auto" />
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {footer.links.map((l) => (
              <li key={l}>
                <a href={LEGAL_PAGES[l]} className="text-sm transition hover:text-cyan">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex items-center justify-center gap-6">
            {footer.socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="block text-cyan transition hover:brightness-125"
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
                    <path d={SOCIAL_ICONS[s.name]} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm">©{new Date().getFullYear()} EVHERFIT. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}
