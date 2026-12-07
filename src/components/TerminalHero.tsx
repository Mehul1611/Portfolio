"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { profile, terminalLines } from "@/data/content";

type Phase =
  | { kind: "typing-cmd"; lineIndex: number; chars: number }
  | { kind: "show-out"; lineIndex: number }
  | { kind: "done" };

export function TerminalHero() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(
    reduce ? { kind: "done" } : { kind: "typing-cmd", lineIndex: 0, chars: 0 },
  );

  const visible = useMemo(() => {
    if (phase.kind === "done") return terminalLines;

    const items: Array<{ type: "cmd" | "out"; text: string; partial?: boolean }> = [];
    for (let i = 0; i < phase.lineIndex; i++) {
      items.push(terminalLines[i]);
    }

    const current = terminalLines[phase.lineIndex];
    if (!current) return items;

    if (phase.kind === "typing-cmd" && current.type === "cmd") {
      items.push({ ...current, text: current.text.slice(0, phase.chars), partial: true });
    } else if (phase.kind === "show-out") {
      items.push(current);
    }

    return items;
  }, [phase]);

  useEffect(() => {
    if (reduce) return;

    if (phase.kind === "done") return;

    const current = terminalLines[phase.lineIndex];
    if (!current) {
      setPhase({ kind: "done" });
      return;
    }

    if (phase.kind === "typing-cmd") {
      if (phase.chars < current.text.length) {
        const id = window.setTimeout(
          () => setPhase({ kind: "typing-cmd", lineIndex: phase.lineIndex, chars: phase.chars + 1 }),
          22 + Math.random() * 18,
        );
        return () => window.clearTimeout(id);
      }
      const id = window.setTimeout(() => {
        const next = phase.lineIndex + 1;
        if (next >= terminalLines.length) {
          setPhase({ kind: "done" });
          return;
        }
        if (terminalLines[next].type === "out") {
          setPhase({ kind: "show-out", lineIndex: next });
        } else {
          setPhase({ kind: "typing-cmd", lineIndex: next, chars: 0 });
        }
      }, 280);
      return () => window.clearTimeout(id);
    }

    if (phase.kind === "show-out") {
      const id = window.setTimeout(() => {
        const next = phase.lineIndex + 1;
        if (next >= terminalLines.length) {
          setPhase({ kind: "done" });
          return;
        }
        setPhase({ kind: "typing-cmd", lineIndex: next, chars: 0 });
      }, 520);
      return () => window.clearTimeout(id);
    }
  }, [phase, reduce]);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-16 pt-28 md:px-8"
    >
      <div className="pointer-events-none absolute inset-0 grid-overlay" aria-hidden />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
        <div>
          <motion.p
            className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            AI Engineer · Data Scientist · {profile.experienceYears} yrs
          </motion.p>

          <motion.h1
            className="font-display mt-4 text-[clamp(2.75rem,8vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight text-[var(--text)]"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            {profile.name}
          </motion.h1>

          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] md:text-lg"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
          >
            {profile.headline}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
            <a
              href="#experience"
              className="cta-primary inline-flex items-center rounded-md px-5 py-3 font-mono text-sm font-semibold tracking-wide transition"
            >
              ./view_experience
            </a>
            <a
              href="#contact"
              className="cta-ghost inline-flex items-center rounded-md px-5 py-3 font-mono text-sm tracking-wide transition"
            >
              initiate_collab
            </a>
          </motion.div>
        </div>

        <motion.div
          className="relative"
          initial={reduce ? false : { opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="terminal-glow scanlines relative overflow-hidden rounded-xl bg-[var(--bg-panel)]">
            <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-[11px] text-[var(--text-dim)]">
                terminal — bash — mehul@ai
              </span>
            </div>

            <div className="min-h-[280px] space-y-4 p-4 font-mono text-[13px] leading-relaxed md:min-h-[320px] md:p-5 md:text-sm">
              {visible.map((line, idx) => (
                <div key={`${line.type}-${idx}`}>
                  {line.type === "cmd" ? (
                    <p className="text-[var(--text)]">
                      <span className="text-[var(--accent)]">$</span>{" "}
                      <span>{line.text}</span>
                      {"partial" in line && line.partial ? (
                        <span className="cursor-blink ml-0.5 inline-block h-[1.05em] w-2 translate-y-[2px] bg-[var(--accent)] align-middle" />
                      ) : null}
                    </p>
                  ) : (
                    <pre className="whitespace-pre-wrap text-[var(--cyan)]/90">{line.text}</pre>
                  )}
                </div>
              ))}
              {phase.kind === "done" ? (
                <p className="text-[var(--text)]">
                  <span className="text-[var(--accent)]">$</span>{" "}
                  <span className="cursor-blink ml-0.5 inline-block h-[1.05em] w-2 translate-y-[2px] bg-[var(--accent)] align-middle" />
                </p>
              ) : null}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
