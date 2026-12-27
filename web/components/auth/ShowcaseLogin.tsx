"use client";

import { TrendingUp, HardDrive } from "lucide-react";
import { SilviOrb } from "@/components/assistant/silvi-orb";

// Sample data for an illustrative storage view, not real usage.
const BAR_DATA = [
  { h: 38, d: "Mon" },
  { h: 62, d: "Tue" },
  { h: 45, d: "Wed" },
  { h: 88, d: "Thu" },
  { h: 52, d: "Fri" },
  { h: 100, d: "Sat", peak: true },
  { h: 65, d: "Sun" },
];

const FILE_TYPES = [
  { name: "Videos", pct: 55, colorClass: "bg-laser-violet" },
  { name: "Documents", pct: 30, colorClass: "bg-silver-smoke" },
  { name: "Archives", pct: 15, colorClass: "bg-white/35" },
];

// Panels sit on the artwork: .glass-strong + the AuthLayout scrim keep every
// text color here at AA or better. Avoid #9a9a9a and #a381ff text on this side.
export function ShowcaseLogin() {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="glass-strong flex items-center gap-3 rounded-2xl p-4">
        <SilviOrb status="idle" size={38} showGlow={false} showRings interactive={false} />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-paper-white">Silvi</span>
            <span className="badge-harvest px-2 py-0.5 font-mono text-[11px]">On watch</span>
          </div>
          <p className="mt-0.5 text-sm text-silver-smoke">Asks you first before anything gets shared.</p>
        </div>
      </div>

      <div className="glass-strong w-full rounded-2xl p-5 xl:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-silver-smoke">
              <HardDrive className="size-3.5 text-[#c9b6ff]" aria-hidden="true" />
              Storage
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold tracking-[-0.03em] text-paper-white">2.4 GB</span>
              <span className="text-sm text-silver-smoke">of 5 GB</span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-[#c9b6ff]">
              <TrendingUp className="size-3.5" aria-hidden="true" />
              180 MB uploaded today
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-white/15 px-2.5 py-1 font-mono text-[11px] text-silver-smoke">
            Sample
          </span>
        </div>

        <div className="mb-2 flex h-18 items-end justify-between gap-2" aria-hidden="true">
          {BAR_DATA.map((bar) => (
            <div key={bar.d} className="flex h-full flex-1 items-end">
              <div
                className={`w-full rounded-t-[4px] ${bar.peak ? "bg-laser-violet" : "bg-white/15"}`}
                style={{ height: `${bar.h}%` }}
              />
            </div>
          ))}
        </div>
        <div className="mb-5 flex justify-between">
          {BAR_DATA.map((bar) => (
            <div
              key={bar.d}
              className={`flex-1 text-center font-mono text-xs ${bar.peak ? "text-[#c9b6ff]" : "text-silver-smoke"}`}
            >
              {bar.d}
            </div>
          ))}
        </div>

        <div className="mb-5 space-y-2.5">
          {FILE_TYPES.map((f) => (
            <div key={f.name} className="flex items-center gap-3">
              <div className="w-24 shrink-0 text-xs text-silver-smoke">{f.name}</div>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className={`h-full rounded-full ${f.colorClass}`} style={{ width: `${f.pct}%` }} />
              </div>
              <div className="w-9 text-right font-mono text-xs text-silver-smoke">{f.pct}%</div>
            </div>
          ))}
        </div>

        <dl className="grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
          {[
            { label: "Files", val: "196" },
            { label: "Private", val: "184" },
            { label: "Shared", val: "12" },
          ].map(({ label, val }) => (
            <div key={label}>
              <dt className="mb-0.5 font-mono text-[11px] uppercase tracking-wider text-silver-smoke">{label}</dt>
              <dd className="text-base font-semibold text-paper-white">{val}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
