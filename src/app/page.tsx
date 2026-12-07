import {
  profile,
  experience,
  projects,
  education,
  tools,
  skills,
  languages,
} from "@/data/resume";

const nav = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

function SectionTitle({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <span className="font-mono text-sm text-accent">{index}</span>
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-mute">
      {children}
    </span>
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      {/* Header */}
      <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/70 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-sm font-bold">
            <span className="text-accent">&lt;</span>MB<span className="text-accent"> /&gt;</span>
          </a>
          <ul className="hidden gap-8 text-sm text-mute md:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-paper">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <a
              href={profile.resumePdf}
              download
              className="hidden text-sm text-mute transition-colors hover:text-paper sm:inline"
            >
              Resume ↓
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md border border-accent/60 px-4 py-1.5 text-sm text-accent transition-colors hover:bg-accent hover:text-ink"
            >
              Hire me
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="grid-bg absolute inset-0" aria-hidden />
          <div className="relative mx-auto flex min-h-[92vh] max-w-5xl flex-col justify-center px-6 pt-24 pb-16">
            <p className="mb-6 font-mono text-sm text-accent-2">
              ● Available for remote frontend roles
            </p>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-2xl text-mute md:text-3xl">
              {profile.role} <span className="text-accent">—</span> {profile.tagline}
            </p>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mute">
              I build fast, well-tested, user-friendly web apps with React, Next.js and
              TypeScript — and I&apos;ve founded two products of my own.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#work"
                className="rounded-md bg-accent px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                See my work
              </a>
              <a
                href={profile.resumePdf}
                download
                className="inline-flex items-center gap-2 rounded-md border border-line px-6 py-3 font-medium transition-colors hover:border-paper"
              >
                Download resume
                <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14" /></svg>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="rounded-md px-2 py-3 font-medium text-mute transition-colors hover:text-paper"
              >
                {profile.email}
              </a>
            </div>

            <dl className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-8">
              {profile.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-3xl font-bold text-paper">{s.value}</dt>
                  <dd className="mt-1 text-sm text-mute">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="mx-auto max-w-5xl space-y-32 px-6 pb-24">
          {/* About */}
          <section id="about" className="scroll-mt-24">
            <SectionTitle index="01" title="About" />
            <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
              <p className="text-lg leading-relaxed text-mute">{profile.summary}</p>
              <div className="space-y-6 rounded-xl border border-line bg-panel p-6 text-sm">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Location
                  </p>
                  <p className="mt-1">{profile.location}</p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Education
                  </p>
                  <p className="mt-1">{education.degree}</p>
                  <p className="text-mute">
                    {education.school} · {education.period}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Languages
                  </p>
                  {languages.map((l) => (
                    <p key={l.name} className="mt-1">
                      {l.name} <span className="text-mute">· {l.level}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Experience */}
          <section id="work" className="scroll-mt-24">
            <SectionTitle index="02" title="Experience" />
            <ol className="relative space-y-12 border-l border-line pl-8">
              {experience.map((job) => (
                <li key={job.company} className="relative">
                  <span className="absolute -left-[37px] top-2 h-3 w-3 rounded-full border-2 border-accent bg-ink" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold">
                      {job.role}{" "}
                      <span className="text-accent">
                        @{" "}
                        {job.href ? (
                          <a href={job.href} target="_blank" rel="noreferrer" className="hover:underline">
                            {job.company}
                          </a>
                        ) : (
                          job.company
                        )}
                      </span>
                    </h3>
                    <span className="font-mono text-sm text-mute">
                      {job.period} · {job.location}
                    </span>
                  </div>
                  {job.blurb && <p className="mt-1 text-sm italic text-mute">{job.blurb}</p>}
                  <ul className="mt-4 space-y-2 text-mute">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent-2" />
                        <span className="leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                  {job.tags && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.tags.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </section>

          {/* Projects */}
          <section id="projects" className="scroll-mt-24">
            <SectionTitle index="03" title="Things I've founded" />
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col rounded-xl border border-line bg-panel p-8 transition-all hover:-translate-y-1 hover:border-accent/60"
                >
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-2">
                    {p.kind}
                  </p>
                  <h3 className="mt-3 flex items-center gap-2 text-2xl font-semibold">
                    {p.name}
                    <span className="text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </h3>
                  <p className="mt-4 flex-1 leading-relaxed text-mute">{p.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="scroll-mt-24">
            <SectionTitle index="04" title="Toolbox" />
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <h3 className="mb-4 font-mono text-sm uppercase tracking-wider text-accent">
                  Tools &amp; Tech
                </h3>
                <div className="flex flex-wrap gap-2">
                  {tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-line bg-panel px-3 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-4 font-mono text-sm uppercase tracking-wider text-accent">
                  Skills
                </h3>
                <ul className="grid gap-2 text-mute sm:grid-cols-2">
                  {skills.map((s) => (
                    <li key={s} className="flex gap-2">
                      <span className="text-accent-2">▸</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="scroll-mt-24">
            <div className="rounded-2xl border border-line bg-panel px-8 py-16 text-center">
              <p className="font-mono text-sm text-accent">05 · What&apos;s next?</p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                Let&apos;s build something.
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-mute">
                I&apos;m open to remote frontend roles and freelance work. My inbox is always open.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-8 inline-block rounded-md bg-accent px-8 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                Say hello
              </a>
              <a
                href={profile.resumePdf}
                download
                className="mt-8 ml-4 inline-block rounded-md border border-line px-8 py-3 font-medium transition-colors hover:border-paper"
              >
                Download resume
              </a>
              <div className="mt-10 flex flex-wrap justify-center gap-6 font-mono text-sm text-mute">
                <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-accent">
                  GitHub
                </a>
                {profile.websites.map((w) => (
                  <a key={w.href} href={w.href} target="_blank" rel="noreferrer" className="hover:text-accent">
                    {w.label}
                  </a>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-line py-8 text-center font-mono text-xs text-mute">
        © {year} {profile.name} · Built with Next.js, TypeScript &amp; Tailwind CSS
      </footer>
    </>
  );
}
