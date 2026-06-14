// ─── Background.tsx ──────────────────────────────────────────────────────────
// Fixed ambient background with animated glowing blobs and a dot grid pattern.

export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Top-left purple blob */}
      <div className="absolute -top-40 -left-32 h-[420px] w-[420px] rounded-full bg-[var(--neon-purple)] opacity-25 blur-[120px] animate-blob" />

      {/* Right blue blob */}
      <div
        className="absolute top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-[var(--neon-blue)] opacity-20 blur-[140px] animate-blob"
        style={{ animationDelay: "-6s" }}
      />

      {/* Bottom cyan blob */}
      <div
        className="absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-[var(--neon-cyan)] opacity-15 blur-[130px] animate-blob"
        style={{ animationDelay: "-12s" }}
      />

      {/* Subtle dot grid overlay */}
      <div className="absolute inset-0 dot-grid opacity-40" />
    </div>
  );
}
