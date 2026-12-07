"use client";

import { experiences } from "@/data/content";
import { SectionReveal } from "./SectionReveal";

export function Experience() {
  return (
    <section id="experience" className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            // work_history
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-5xl">
            Experience
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
            Production AI systems with measurable business impact — agents, RAG, and data platforms.
          </p>
        </SectionReveal>

        <div className="mt-14 space-y-16">
          {experiences.map((job, jobIdx) => (
            <SectionReveal key={job.id} delay={jobIdx * 0.05}>
              <article className="border-t border-[var(--border)] pt-10">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-2xl font-bold md:text-3xl">{job.company}</h3>
                      <span className="rounded border border-[var(--border-bright)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                        {job.type}
                      </span>
                    </div>
                    {job.via ? (
                      <p className="mt-1 font-mono text-xs text-[var(--text-dim)]">{job.via}</p>
                    ) : null}
                    <p className="mt-2 text-lg text-[var(--text)]">{job.role}</p>
                    <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                      {job.period} · {job.location}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:max-w-md lg:flex-1">
                    {job.metrics.map((m) => (
                      <div key={m.label} className="metric-cell rounded-lg px-3 py-3 text-center">
                        <p className="font-display text-xl font-bold text-[var(--accent)] md:text-2xl">
                          {m.value}
                        </p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10 space-y-8">
                  {job.projects.map((project) => (
                    <div key={project.name} className="group">
                      <h4 className="font-mono text-sm font-semibold text-[var(--cyan)] transition-colors group-hover:text-[var(--accent)]">
                        ▸ {project.name}
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[11px] text-[var(--text-muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <ul className="mt-4 space-y-2.5">
                        {project.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="max-w-4xl text-sm leading-relaxed text-[var(--text-muted)] md:text-[15px]"
                          >
                            <span className="mr-2 text-[var(--accent-dim)]">—</span>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
