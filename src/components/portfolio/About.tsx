// ─── About.tsx ────────────────────────────────────────────────────────────────
// About section with profile photo, personal info cards, and trait badges.

import { motion } from "framer-motion";
import {
  Brain, Cake, Flag, Languages as LanguagesIcon,
  Lightbulb, Mail, MapPin, Phone, Rocket, Sparkles, Target,
} from "lucide-react";
import profileAboutImage from "@/assets/profile about.png";

// ── Data ──────────────────────────────────────────────────────────────────────

const PERSONAL_INFO = [
  { icon: Mail,          label: "Email",       value: "mohamedtharik017@gmail.com" },
  { icon: Phone,         label: "Phone",       value: "+61 409 904 505" },
  { icon: Cake,          label: "Birthday",    value: "Feb 3, 2005" },
  { icon: MapPin,        label: "Location",    value: "Perth, Australia" },
  { icon: Flag,          label: "Nationality", value: "Sri Lankan" },
  { icon: LanguagesIcon, label: "Languages",   value: "English, Sinhala, Tamil" },
];

const TRAITS = [
  { icon: Lightbulb, label: "Creative" },
  { icon: Target,    label: "Detail-Oriented" },
  { icon: Brain,     label: "Problem Solver" },
  { icon: Sparkles,  label: "Passionate" },
  { icon: Rocket,    label: "Fast Learner" },
];

// ── Main Export ───────────────────────────────────────────────────────────────

export function About() {
  return (
    <section id="about" className="relative py-28 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">

        {/* Left — Profile photo */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          {/* Ambient glow blobs */}
          <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-[var(--neon-purple)] opacity-30 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-[var(--neon-blue)] opacity-30 blur-3xl" />

          {/* Photo frame */}
          <div className="relative aspect-[4/5] max-w-md mx-auto rounded-3xl glass-strong neon-border overflow-hidden glow-shadow">
            <img
              src={profileAboutImage}
              alt="Mohamed Tharik"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </motion.div>

        {/* Right — Bio and info */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--neon-cyan)] mb-3">About Me</p>

          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Designing with <span className="text-gradient">intention</span> & soul.
          </h2>

          <p className="mt-6 text-[var(--muted-foreground)] leading-relaxed">
            I am a designer with a passion for understanding the interaction of human behaviour
            and new technology, with a special interest in making complex data concepts into
            "tactile" digital experiences. My work is largely about a balance of technical logic
            and visual empathy, making everything flexible and natural, not over-functioning.
          </p>

          <p className="mt-3 text-[var(--muted-foreground)] leading-relaxed">
            Currently studying at{" "}
            <span className="text-[var(--foreground)]">Curtin University</span>, pursuing{" "}
            <span className="text-[var(--foreground)]">BSc (Hons) in Information Technology</span>.
          </p>

          {/* Personal info cards */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PERSONAL_INFO.map((info) => (
              <div
                key={info.label}
                className="flex items-center gap-3 rounded-2xl glass p-4 hover:glow-shadow-sm transition-shadow"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-aurora">
                  <info.icon className="size-5 text-[var(--primary-foreground)]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                    {info.label}
                  </p>
                  <p className="text-sm font-medium text-[var(--foreground)] truncate">{info.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Trait badges */}
          <div className="mt-8 flex flex-wrap gap-3">
            {TRAITS.map((trait) => (
              <div
                key={trait.label}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm hover:glow-shadow-sm transition-shadow"
              >
                <trait.icon className="size-4 text-[var(--neon-cyan)]" />
                {trait.label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
