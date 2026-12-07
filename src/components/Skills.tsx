"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skillGroups } from "@/data/content";
import { SectionReveal } from "./SectionReveal";

export function Skills() {
  const reduce = useReducedMotion();

  return (
    <section id="skills" className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="section-rule absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            // stack_matrix
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-5xl">
            Skills
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
            Depth across agentic AI, RAG systems, and cloud-backed serving — calibrated from production work.
          </p>
        </SectionReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {skillGroups.map((group, gIdx) => (
            <SectionReveal key={group.id} delay={gIdx * 0.08}>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/60 p-6 md:p-8">
                <h3 className="font-mono text-sm font-semibold text-[var(--cyan)]">
                  {group.icon} {group.title}
                </h3>
                <ul className="mt-6 space-y-5">
                  {group.skills.map((skill, sIdx) => (
                    <li key={skill.name}>
                      <div className="mb-2 flex items-baseline justify-between gap-3">
                        <span className="text-sm text-[var(--text)]">{skill.name}</span>
                        <span className="font-mono text-[10px] text-[var(--text-dim)]">
                          {skill.years} · {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                        <motion.div
                          className="skill-track h-full rounded-full"
                          initial={reduce ? false : { width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{
                            duration: 0.8,
                            delay: reduce ? 0 : 0.08 + sIdx * 0.04,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
