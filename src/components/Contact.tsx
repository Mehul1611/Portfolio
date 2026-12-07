"use client";

import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/content";
import { SectionReveal } from "./SectionReveal";

export function Contact() {
  const reduce = useReducedMotion();

  return (
    <section id="contact" className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="section-rule absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <div className="overflow-hidden rounded-2xl border border-[var(--border-bright)] bg-[var(--bg-panel)] p-8 md:p-14">
            <p className="font-mono text-xs text-[var(--accent)]">$ ./initiate_collaboration.sh</p>
            <h2 className="font-display mt-4 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
              Let&apos;s build something that ships.
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--text-muted)] md:text-lg">
              Open to roles, collaborations, and hard AI product problems — agents, RAG, evals, and
              production ML systems.
            </p>

            <motion.div
              className="mt-10 flex flex-wrap gap-3"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              <a
                href={`mailto:${profile.email}`}
                className="cta-primary inline-flex rounded-md px-5 py-3 font-mono text-sm font-semibold transition"
              >
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="cta-ghost inline-flex rounded-md px-5 py-3 font-mono text-sm transition"
              >
                {profile.phone}
              </a>
            </motion.div>

            <div className="mt-10 grid gap-4 border-t border-[var(--border)] pt-8 font-mono text-sm text-[var(--text-muted)] sm:grid-cols-3">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">Location</p>
                <p className="mt-1">{profile.location}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">LinkedIn</p>
                {profile.linkedIn ? (
                  <a
                    href={profile.linkedIn}
                    className="link-accent mt-1 inline-block break-all"
                    target="_blank"
                    rel="noreferrer"
                  >
                    linkedin.com/in/mehul-sharma-a60617253
                  </a>
                ) : (
                  <p className="mt-1 text-[var(--warn)]">URL pending — add when ready</p>
                )}
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">GitHub</p>
                {profile.github ? (
                  <a
                    href={profile.github}
                    className="link-accent mt-1 inline-block"
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com/Mehul1611
                  </a>
                ) : (
                  <p className="mt-1 text-[var(--warn)]">URL pending — add when ready</p>
                )}
              </div>
            </div>
          </div>
        </SectionReveal>

        <footer className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] pt-8 font-mono text-xs text-[var(--text-dim)] md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>Built as an original portfolio · terminal-inspired UX</p>
        </footer>
      </div>
    </section>
  );
}
