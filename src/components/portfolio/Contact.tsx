// ─── Contact.tsx ──────────────────────────────────────────────────────────────
// Contact section with a Formspree-powered form that sends emails directly.
// Replace YOUR_FORMSPREE_ID with your actual Formspree endpoint ID.

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Download, Github, Instagram, Linkedin, Mail, MapPin, MessageCircle, Send } from "lucide-react";

// ── Config ────────────────────────────────────────────────────────────────────

// 1. Go to https://formspree.io and create a free account
// 2. Create a new form and copy the ID (e.g. "xpwzgkla")
// 3. Replace the value below with your ID
const FORMSPREE_ID = "YOUR_FORMSPREE_ID";

// ── Data ──────────────────────────────────────────────────────────────────────

const SOCIALS = [
  { icon: Linkedin,      href: "#", label: "LinkedIn" },
  { icon: Github,        href: "#", label: "GitHub" },
  { icon: Instagram,     href: "#", label: "Instagram" },
  { icon: MessageCircle, href: "#", label: "WhatsApp" },
];

// ── Field Component ───────────────────────────────────────────────────────────

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

function Field({ label, ...props }: FieldProps) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
        {label}
      </span>
      <input
        {...props}
        className="mt-2 w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[var(--neon-blue)] transition-all placeholder:text-[var(--muted-foreground)]/60"
      />
    </label>
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method:  "POST",
        body:    data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("sent");
        form.reset();
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative py-28 px-6 lg:px-10 overflow-hidden">
      {/* Background glow blob */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], rotate: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/4 h-[420px] w-[420px] rounded-full bg-[var(--neon-purple)] opacity-20 blur-[120px] pointer-events-none"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--neon-cyan)] mb-3">Contact</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">
            Let's <span className="text-gradient">Create Together</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-2xl font-display leading-snug">
              Have a project in mind, or just want to say hi?{" "}
              <span className="text-gradient">Let's talk.</span>
            </p>

            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <span className="rounded-xl glass p-2.5 text-[var(--neon-cyan)]">
                  <Mail className="size-4" />
                </span>
                <span>mohamedtharik017@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="rounded-xl glass p-2.5 text-[var(--neon-cyan)]">
                  <MapPin className="size-4" />
                </span>
                <span>Perth, Australia</span>
              </li>
            </ul>

            <div className="mt-8 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="rounded-xl glass p-3 hover:text-[var(--neon-cyan)] hover:glow-shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <s.icon className="size-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl glass-strong p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name"  name="name"  type="text"  placeholder="Your name"        required />
              <Field label="Email" name="email" type="email" placeholder="you@example.com"  required />
            </div>
            <Field label="Subject" name="subject" type="text" placeholder="What's this about?" />

            <label className="block">
              <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                Message
              </span>
              <textarea
                name="message"
                rows={5}
                placeholder="Tell me about your project..."
                required
                className="mt-2 w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[var(--neon-blue)] transition-all placeholder:text-[var(--muted-foreground)]/60 resize-none"
              />
            </label>

            {/* Submit button */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-aurora text-[var(--primary-foreground)] font-medium glow-shadow hover:scale-[1.01] transition-transform disabled:opacity-70"
            >
              {status === "sending" && "Sending…"}
              {status === "sent"    && "Message Sent ✦"}
              {status === "error"   && "Something went wrong — try again"}
              {status === "idle"    && (<>Send Message <Send className="size-4" /></>)}
            </button>

            {/* Download Resume */}
            <a
              href="#"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl glass neon-border font-medium hover:glow-shadow-sm transition-shadow"
            >
              <Download className="size-4" />
              Download My Resume
            </a>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
