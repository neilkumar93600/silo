"use client";

// One entrance for the whole panel. Transform only, so the showcase is
// visible on first paint (no opacity 0 hold). Reduced motion is handled
// globally in globals.css.
export function GSAPShowcase({ children }: { children: React.ReactNode }) {
  return <div className="animate-rise-in w-full [animation-delay:80ms]">{children}</div>;
}
