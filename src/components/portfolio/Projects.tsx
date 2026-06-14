// ─── Projects.tsx ─────────────────────────────────────────────────────────────
// Filterable project grid with animated card transitions.

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ImageIcon } from "lucide-react";

// ── Types & Data ──────────────────────────────────────────────────────────────

type Category = "Projects" | "Web Design";

interface Project {
  title:    string;
  cat:      Category;
  desc:     string;
  gradient: string;
}

const PROJECTS: Project[] = [
  {
    title:    "[Project One]",
    cat:      "Projects",
    desc:     "[Brief description of the brand identity work and creative direction.]",
    gradient: "from-fuchsia-500/40 to-indigo-500/40",
  },
  {
    title:    "[Project Two]",
    cat:      "Web Design",
    desc:     "[Brief description of the responsive web design experience.]",
    gradient: "from-cyan-400/40 to-blue-600/40",
  },
  {
    title:    "[Project Three]",
    cat:      "Projects",
    desc:     "[Brief description of poster series / editorial design work.]",
    gradient: "from-purple-500/40 to-pink-500/40",
  },
  {
    title:    "[Project Four]",
    cat:      "Web Design",
    desc:     "[Brief description of a SaaS dashboard interface design.]",
    gradient: "from-emerald-400/40 to-cyan-500/40",
  },
  {
    title:    "[Project Five]",
    cat:      "Projects",
    desc:     "[Brief description of packaging and product label design.]",
    gradient: "from-amber-400/40 to-rose-500/40",
  },
  {
    title:    "[Project Six]",
    cat:      "Web Design",
    desc:     "[Brief description of a landing page micro-site project.]",
    gradient: "from-violet-500/40 to-cyan-400/40",
  },
];

const FILTERS = ["All", "Projects", "Web Design"] as const;
type Filter = (typeof FILTERS)[number];

// ── Main Export ───────────────────────────────────────────────────────────────

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  return (
    <section id="work" className="relative py-28 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--neon-cyan)] mb-3">
            Selected Work
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">
            My <span className="text-gradient">Work</span>
          </h2>
        </div>

        {/* Filter buttons */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex glass rounded-full p-1.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === f
                    ? "bg-gradient-aurora text-[var(--primary-foreground)] glow-shadow-sm"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Project cards */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, i) => (
              <motion.article
                layout
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-3xl glass overflow-hidden hover:glow-shadow transition-shadow"
              >
                {/* Project thumbnail */}
                <div className={`relative aspect-[4/3] bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 dot-grid opacity-50" />
                  <div className="absolute inset-0 flex items-center justify-center text-white/70">
                    <ImageIcon className="size-12" strokeWidth={1.2} />
                  </div>
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider glass-strong">
                    {project.cat}
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold group-hover:text-gradient transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--muted-foreground)] leading-relaxed">
                    {project.desc}
                  </p>
                  <a
                    href="#"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--neon-cyan)] group/link"
                  >
                    View Project
                    <ArrowUpRight className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
