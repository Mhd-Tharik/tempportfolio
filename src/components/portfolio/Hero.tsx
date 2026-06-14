// ─── Hero.tsx ─────────────────────────────────────────────────────────────────
// Full-screen landing section with typewriter effect, particle field,
// animated gradient mesh, and a rotating photo frame.

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Github, Instagram, Linkedin, MessageCircle } from "lucide-react";
import profileImage from "@/assets/profile.png";

// ── Data ──────────────────────────────────────────────────────────────────────

const ROLES = ["Graphic Designer", "Web Designer", "Video Editor", "Creative Visionary"];

const SOCIALS = [
  { icon: Linkedin,      href: "#", label: "LinkedIn" },
  { icon: Github,        href: "#", label: "GitHub" },
  { icon: Instagram,     href: "#", label: "Instagram" },
  { icon: MessageCircle, href: "#", label: "WhatsApp" },
];

// ── Typewriter Hook ───────────────────────────────────────────────────────────

function useTypewriter(words: string[], speed = 80, pause = 1400) {
  const [index, setIndex]     = useState(0);
  const [text, setText]       = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];

    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), pause);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setIndex((v) => v + 1);
        }
      }
    }, deleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

// ── Sub-components ────────────────────────────────────────────────────────────

/** Randomly positioned glowing star particles */
function ParticleField() {
  const stars = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id:    i,
        x:     Math.random() * 100,
        y:     Math.random() * 100,
        size:  Math.random() * 2 + 0.5,
        delay: Math.random() * 4,
        dur:   2 + Math.random() * 4,
      })),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            left:      `${s.x}%`,
            top:       `${s.y}%`,
            width:     s.size,
            height:    s.size,
            opacity:   0.6,
            animation: `glow ${s.dur}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/** Slow-drifting gradient blobs behind the content */
function GradientMesh() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ x: [0, 60, -40, 0], y: [0, -40, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 h-[520px] w-[520px] rounded-full bg-[var(--neon-purple)] opacity-30 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, -50, 40, 0], y: [0, 40, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 right-1/4 h-[480px] w-[480px] rounded-full bg-[var(--neon-blue)] opacity-25 blur-[130px]"
      />
    </div>
  );
}

/** Circular photo with rotating gradient ring and floating accents */
function PhotoFrame() {
  return (
    <div className="relative h-[360px] w-[360px] sm:h-[420px] sm:w-[420px] max-w-full">
      {/* Outer glow blob */}
      <div className="absolute inset-0 rounded-full bg-gradient-aurora opacity-40 blur-3xl animate-blob" />

      {/* Rotating gradient ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full p-[3px]"
        style={{
          background: "conic-gradient(from 0deg, var(--neon-blue), var(--neon-purple), var(--neon-cyan), var(--neon-blue))",
          filter:     "drop-shadow(0 0 18px var(--neon-blue))",
        }}
      >
        <div className="h-full w-full rounded-full bg-[var(--background)]" />
      </motion.div>

      {/* Counter-rotating dashed ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-5 rounded-full border border-dashed border-white/15"
      />

      {/* Profile photo */}
      <div className="absolute inset-3 rounded-full overflow-hidden glass-strong">
        <img
          src={profileImage}
          alt="Mohamed Tharik"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* Floating accent squares */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-2 -left-2 h-16 w-16 rounded-2xl glass neon-border"
      />
      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-4 -right-4 h-12 w-12 rounded-full glass neon-border"
      />
    </div>
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────

export function Hero() {
  const role = useTypewriter(ROLES);
  const ref  = useRef<HTMLDivElement>(null);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center pt-24 pb-16">
      <GradientMesh />
      <ParticleField />
      <div className="absolute inset-0 bg-[var(--gradient-radial)] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl w-full px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left — Text content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-[var(--muted-foreground)] mb-6">
            <span className="size-1.5 rounded-full bg-green-400 animate-pulse" />
            Available for new projects
          </div>

          {/* Name */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
            Hi, I'm <span className="text-gradient">Mohamed Tharik</span>
          </h1>

          {/* Typewriter role */}
          <div className="mt-4 text-2xl sm:text-3xl font-display font-semibold text-[var(--foreground)]/90 h-10">
            <span className="text-gradient">{role}</span>
            <span
              className="inline-block w-[3px] h-7 ml-1 align-middle bg-[var(--neon-cyan)]"
              style={{ animation: "blink 1s steps(2) infinite" }}
            />
          </div>

          {/* Tagline */}
          <p className="mt-6 max-w-xl text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
            I design digital experiences that merge aesthetics with purpose.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-aurora text-[var(--primary-foreground)] font-medium glow-shadow hover:scale-[1.03] transition-transform"
            >
              Explore My Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass neon-border font-medium hover:glow-shadow-sm transition-shadow"
            >
              <Download className="size-4" />
              Download CV
            </a>
          </div>

          {/* Social links */}
          <div className="mt-8 flex items-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="rounded-xl glass p-2.5 hover:text-[var(--neon-cyan)] hover:glow-shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <s.icon className="size-4" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right — Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="flex justify-center lg:justify-end"
        >
          <PhotoFrame />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--muted-foreground)]"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ArrowDown className="size-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
