// ─── Certifications.tsx ───────────────────────────────────────────────────────
// Auto-scrolling marquee of certification cards.

import { Award } from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────────────

const CERTS = [
  { name: "[Certification One]",   issuer: "[Issuing Body]" },
  { name: "[Certification Two]",   issuer: "[Issuing Body]" },
  { name: "[Certification Three]", issuer: "[Issuing Body]" },
  { name: "[Certification Four]",  issuer: "[Issuing Body]" },
  { name: "[Certification Five]",  issuer: "[Issuing Body]" },
  { name: "[Certification Six]",   issuer: "[Issuing Body]" },
];

// ── Cert Card ─────────────────────────────────────────────────────────────────

interface CardProps {
  name:   string;
  issuer: string;
}

function CertCard({ name, issuer }: CardProps) {
  return (
    <div className="group shrink-0 w-72 rounded-2xl glass-strong p-5 hover:glow-shadow-sm transition-all">
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-gradient-to-br from-[var(--neon-purple)]/25 to-[var(--neon-blue)]/25 mb-4">
        <div className="absolute inset-0 dot-grid opacity-40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Award className="size-12 text-[var(--neon-cyan)]" strokeWidth={1.3} />
        </div>
        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider glass">
          [Certificate]
        </div>
      </div>

      <h3 className="font-display text-base font-semibold leading-tight">{name}</h3>
      <p className="text-xs text-[var(--muted-foreground)] mt-1">{issuer}</p>
    </div>
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────

export function Certifications() {
  // Duplicate the list so the marquee loops seamlessly
  const loop = [...CERTS, ...CERTS];

  return (
    <section id="certifications" className="relative py-28 overflow-hidden">
      {/* Section heading */}
      <div className="px-6 lg:px-10 mb-14 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--neon-cyan)] mb-3">Credentials</p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold">
          <span className="text-gradient">Certifications</span>
        </h2>
      </div>

      {/* Marquee strip */}
      <div className="relative group">
        {/* Edge fade — left */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-40 z-10 bg-gradient-to-r from-[var(--background)] to-transparent" />
        {/* Edge fade — right */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-40 z-10 bg-gradient-to-l from-[var(--background)] to-transparent" />

        {/* Scrolling cards — pauses on hover */}
        <div
          className="flex w-max gap-6 group-hover:[animation-play-state:paused]"
          style={{ animation: "marquee 38s linear infinite" }}
        >
          {loop.map((cert, i) => (
            <CertCard key={i} {...cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
