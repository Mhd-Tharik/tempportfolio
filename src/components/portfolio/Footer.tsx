// ─── Footer.tsx ───────────────────────────────────────────────────────────────
// Simple footer with logo, nav links, and social icons.

import { Github, Instagram, Linkedin, MessageCircle } from "lucide-react";

const NAV_LINKS = [
  { href: "#about",          label: "About" },
  { href: "#skills",         label: "Skills" },
  { href: "#work",           label: "Projects" },
  { href: "#journey",        label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact",        label: "Contact" },
];

const SOCIALS = [
  { icon: Linkedin,      href: "#", label: "LinkedIn" },
  { icon: Github,        href: "#", label: "GitHub" },
  { icon: Instagram,     href: "#", label: "Instagram" },
  { icon: MessageCircle, href: "#", label: "WhatsApp" },
];

export function Footer() {
  return (
    <footer className="relative pt-12 pb-8 px-6 lg:px-10">
      {/* Top divider line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--neon-purple)] to-transparent" />

      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <a href="#home" className="font-display text-lg font-bold">
          <span className="text-gradient">Mohamed Tharik</span>
        </a>

        {/* Nav links */}
        <ul className="flex flex-wrap items-center gap-6 text-sm text-[var(--muted-foreground)]">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-[var(--foreground)] transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Social icons */}
        <div className="flex gap-2">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="rounded-lg glass p-2 hover:text-[var(--neon-cyan)] hover:glow-shadow-sm transition-all"
            >
              <s.icon className="size-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <p className="mt-6 text-center text-xs text-[var(--muted-foreground)]">
        © {new Date().getFullYear()} Mohamed Tharik. Crafted with care.
      </p>
    </footer>
  );
}
