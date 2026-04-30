/** Site-wide animated aurora background */
export const Background = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-hero" />
    <div className="absolute inset-0 grid-bg opacity-60" />
    {/* Floating orbs */}
    <div className="absolute -top-40 -left-32 h-[480px] w-[480px] rounded-full bg-primary/30 blur-3xl animate-orb" />
    <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-secondary/30 blur-3xl animate-orb [animation-delay:-6s]" />
    <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-primary-glow/20 blur-3xl animate-orb [animation-delay:-12s]" />
    {/* noise overlay using svg data uri for grain */}
    <div
      className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      }}
    />
  </div>
);
