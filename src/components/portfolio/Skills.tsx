// ─── Skills.tsx ───────────────────────────────────────────────────────────────
// Skills section with animated progress bars that trigger on scroll-into-view.

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Clapperboard, Code } from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────────────

const SKILL_GROUPS = [
  {
    icon:  Code,
    title: "Design & Development",
    tags:  ["Adobe Photoshop", "Illustrator", "Figma", "UI/UX Design", "HTML/CSS", "Python", "Web Design", "Brand Identity"],
    bars:  [
      { label: "Graphic Design", pct: 100 },
      { label: "Web Design",     pct: 100 },
      { label: "Python / Programming", pct: 80 },
    ],
  },
  {
    icon:  Clapperboard,
    title: "Visual Media & Production",
    tags:  ["Premiere Pro", "After Effects", "Lightroom", "Adobe Audition", "Photography", "Videography", "Visual Effects", "Photo Editing"],
    bars:  [
      { label: "Video Editing",  pct: 100 },
      { label: "Photo Editing",  pct: 100 },
      { label: "Visual Effects", pct: 80 },
    ],
  },
];

// ── Animated Progress Bar ─────────────────────────────────────────────────────

interface BarProps {
  label: string;
  pct:   number;
}

function Bar({ label, pct }: BarProps) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (inView) setWidth(pct);
  }, [inView, pct]);

  return (
    <div ref={ref}>
      <div className="flex justify-between text-xs mb-2">
        <span className="text-[var(--foreground)]/90">{label}</span>
        <span className="text-[var(--muted-foreground)]">{width}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full bg-gradient-aurora transition-[width] duration-[1500ms] ease-out"
          style={{ width: `${width}%`, boxShadow: "0 0 10px var(--neon-blue)" }}
        />
      </div>
    </div>
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────

export function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--neon-cyan)] mb-3">Skills</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">
            What <span className="text-gradient">I Do</span>
          </h2>
        </div>

        {/* Skill cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative rounded-3xl glass-strong p-8 overflow-hidden group"
            >
              {/* Hover glow */}
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gradient-aurora opacity-10 blur-3xl group-hover:opacity-25 transition-opacity" />

              {/* Card header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="rounded-xl bg-gradient-aurora p-2.5 text-[var(--primary-foreground)] glow-shadow-sm">
                  <group.icon className="size-5" />
                </div>
                <h3 className="font-display text-2xl font-semibold">{group.title}</h3>
              </div>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full text-xs glass hover:text-[var(--neon-cyan)] hover:glow-shadow-sm transition-all"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Progress bars */}
              <div className="space-y-5">
                {group.bars.map((bar) => (
                  <Bar key={bar.label} {...bar} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
