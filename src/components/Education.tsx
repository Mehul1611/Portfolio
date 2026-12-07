"use client";

import { achievements, education } from "@/data/content";
import { SectionReveal } from "./SectionReveal";

export function Education() {
  return (
    <section id="education" className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="section-rule absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            // credentials
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-5xl">
            Education & Achievements
          </h2>
        </SectionReveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <SectionReveal>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-panel)] p-7 md:p-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-dim)]">
                EDUCATION
              </p>
              <h3 className="font-display mt-3 text-2xl font-bold md:text-3xl">{education.degree}</h3>
              <p className="mt-2 text-[var(--text-muted)]">{education.school}</p>
              <div className="mt-6 flex flex-wrap gap-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                    Period
                  </p>
                  <p className="mt-1 font-mono text-sm text-[var(--accent)]">{education.period}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                    CGPA
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-[var(--accent)]">
                    {education.gpa}
                  </p>
                </div>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08}>
            <div className="h-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/70 p-7 md:p-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-dim)]">
                CERTIFICATIONS & ACHIEVEMENTS
              </p>
              <ul className="mt-5 space-y-3">
                {achievements.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-[var(--accent-dim)] pl-3 text-sm leading-relaxed text-[var(--text-muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
