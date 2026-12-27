"use client";

import { cn } from "@/lib/utils";

const LABELS = ["Too short", "Weak", "Fair", "Good", "Strong"];
// Text colors are AA on the frosted form card (>= 5:1). #ef4444 was 4.2:1.
const COLORS = ["bg-[#f87171]", "bg-[#f87171]", "bg-[#fbbf24]", "bg-laser-violet", "bg-signal-green"];
const TEXT_COLORS = ["text-[#f87171]", "text-[#f87171]", "text-[#fbbf24]", "text-[#c9b6ff]", "text-signal-green"];

function scorePassword(password: string): number {
  // Under 8 is rejected on submit, so never call it "Good".
  if (password.length < 8) return 0;
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return Math.min(score, 4);
}

export function PasswordStrengthMeter({ password }: { password: string }) {
  if (!password) return null;

  const score = scorePassword(password);

  return (
    <div className="flex flex-col gap-1.5 pt-1.5">
      <div className="flex gap-1.5" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn("h-1 flex-1 rounded-full transition-colors duration-300", i < score ? COLORS[score] : "bg-white/10")}
          />
        ))}
      </div>
      <p className="flex items-center justify-between text-xs" aria-live="polite">
        <span className="text-silver-smoke">Strength</span>
        <span className={cn("font-semibold", TEXT_COLORS[score])}>{LABELS[score]}</span>
      </p>
    </div>
  );
}
