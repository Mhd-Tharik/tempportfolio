// ─── Journey.tsx ──────────────────────────────────────────────────────────────
// Alternating timeline showing education history.

import { motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────────────

const JOURNEY_ITEMS = [
  {
    icon:  GraduationCap,
    title: "Curtin University",
    sub:   "Currently Enrolled · BSc (Hons) Information Technology",
    desc:  "Currently pursuing my Bachelor's degree at Curtin University.",
  },
  {
    icon:  School,
    title: "Advance Level Examinations",
    sub:   "Advance Level Examinations · Completed 2024",
    desc:  "Successfully completed the Advance Level (A/L) examinations, with strong results that secured entry into higher education.",
  },
  {
    icon:  School,
    title: "Ordinary Level Examinations",
    sub:   "Ordinary Level Examinations · Completed 2021",
    desc:  "Successfully completed the Ordinary Level Exams (O/L), achieving strong results across core subjects.",
  },
  {
    icon:  School,
    title: "Loyola College Negombo",
    sub:   "School Education · Until 2026",
    desc:  "Completed secondary education, building a strong foundation in creativity and academics.",
  },
];

// ── Main Export ───────────────────────────────────────────────────────────────

export function Journey() {
  return (
    <section id="journey" className="relative py-28 px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--neon-cyan)] mb-3">
            Education & Achievements
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">
            My <span className="text-gradient">Journey</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--neon-purple)] to-transparent md:-translate-x-1/2" />

          <div className="space-y-12">
            {JOURNEY_ITEMS.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className={`relative md:grid md:grid-cols-2 md:gap-12 ${
                    isLeft ? "" : "md:[&>*:first-child]:order-2"
                  }`}
                >
                  {/* Card */}
                  <div className={`pl-16 md:pl-0 ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className="group relative rounded-2xl glass p-6 hover:-translate-y-1 transition-transform overflow-hidden">
                      {/* Accent bar */}
                      <div
                        className={`absolute inset-y-0 ${isLeft ? "right-0" : "left-0"} w-1 bg-gradient-aurora opacity-80`}
                      />

                      {/* Icon + Title */}
                      <div className={`flex items-center gap-3 mb-2 ${isLeft ? "md:justify-end" : ""}`}>
                        <div className="rounded-xl bg-white/5 p-2 text-[var(--neon-cyan)]">
                          <item.icon className="size-5" />
                        </div>
                        <h3 className="font-display text-2xl font-semibold whitespace-nowrap">
                          {item.title}
                        </h3>
                      </div>

                      <p className="text-sm text-[var(--neon-blue)] mb-2">{item.sub}</p>
                      <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>

                  {/* Spacer (desktop only) */}
                  <div className="hidden md:block" />

                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 top-6 -translate-x-1/2">
                    <div className="size-4 rounded-full bg-gradient-aurora glow-shadow-sm ring-4 ring-[var(--background)]" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
