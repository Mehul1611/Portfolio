"use client";

import { projects } from "@/data/content";
import { SectionReveal } from "./SectionReveal";

export function Projects() {
  return (
    <section id="projects" className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="section-rule absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            // selected_builds
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-5xl">
            Projects
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
            Side and showcase systems spanning GraphRAG, recommendations, and operational analytics.
          </p>
        </SectionReveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <SectionReveal key={project.id} delay={idx * 0.06}>
              <article className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-6 transition duration-300 hover:border-[var(--accent-dim)] hover:bg-[var(--bg-panel)]">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
                    {project.status} · {project.codename}
                  </p>
                </div>
                <h3 className="font-display mt-4 text-xl font-bold leading-snug">{project.name}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--border-bright)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                  {project.stack.slice(0, 6).map((tech) => (
                    <span key={tech} className="font-mono text-[10px] text-[var(--text-dim)]">
                      {tech}
                      {tech !== project.stack.slice(0, 6).at(-1) ? " ·" : ""}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex gap-4 font-mono text-xs">
                  {project.github ? (
                    <a href={project.github} className="link-accent" target="_blank" rel="noreferrer">
                      GitHub ↗
                    </a>
                  ) : (
                    <span className="text-[var(--text-dim)]">GitHub — pending</span>
                  )}
                  {project.live ? (
                    <a href={project.live} className="link-accent" target="_blank" rel="noreferrer">
                      Live ↗
                    </a>
                  ) : (
                    <span className="text-[var(--text-dim)]">Live — pending</span>
                  )}
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
