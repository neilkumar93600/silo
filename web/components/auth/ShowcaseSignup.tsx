"use client";

import { Upload, EyeOff, Link2Off, Bell } from "lucide-react";
import { SilviOrb } from "@/components/assistant/silvi-orb";

const FEATURES = [
  {
    icon: Upload,
    title: "Uploads skip our server",
    desc: "Files go straight to storage from your browser.",
  },
  {
    icon: EyeOff,
    title: "Only you can open it",
    desc: "Nothing is visible to anyone until you share it.",
  },
  {
    icon: Link2Off,
    title: "Take a share back",
    desc: "Turn a link off and it stops working at once.",
  },
];

// Sample events that tell the private, share, revoke story. Not real activity.
const EVENTS = [
  { time: "Just now", msg: "contract.pdf uploaded", status: "Private" },
  { time: "2 min ago", msg: "Link to pitch-deck.pdf created", status: "Shared" },
  { time: "5 min ago", msg: "Link to pitch-deck.pdf turned off", status: "Revoked" },
];

// Panels sit on the artwork: .glass-strong + the AuthLayout scrim keep every
// text color here at AA or better. Avoid #9a9a9a and #a381ff text on this side.
export function ShowcaseSignup() {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="glass-strong flex items-center gap-3 rounded-2xl p-4">
        <SilviOrb status="idle" size={38} showGlow={false} showRings interactive={false} />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-paper-white">Your drive is a minute away</span>
            <span className="badge-harvest px-2 py-0.5 font-mono text-[11px]">5 GB free</span>
          </div>
          <p className="mt-0.5 text-sm text-silver-smoke">No card needed. Name, email, password, done.</p>
        </div>
      </div>

      <div className="glass-strong w-full rounded-2xl p-5 xl:p-6">
        <p className="mb-5 text-2xl font-bold leading-[1.05] tracking-[-0.03em] text-paper-white xl:text-3xl">
          Frosted until you share. <span className="text-[#c9b6ff]">Clear when you choose.</span>
        </p>

        <ul className="mb-5 divide-y divide-white/10 border-y border-white/10">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="flex items-center gap-3 py-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#a381ff]/30 bg-[#a381ff]/12 text-[#c9b6ff]">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-paper-white">{title}</div>
                <p className="text-sm text-silver-smoke">{desc}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-silver-smoke">
            <Bell className="size-3.5 text-[#c9b6ff]" aria-hidden="true" />
            Recent activity
          </div>
          <span className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[11px] text-silver-smoke">
            Sample
          </span>
        </div>

        <ul className="space-y-1.5">
          {EVENTS.map((e) => (
            <li
              key={e.msg}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.04] px-3 py-2"
            >
              <span className="truncate font-mono text-xs text-foreground">{e.msg}</span>
              <span className="flex shrink-0 items-center gap-2">
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                    e.status === "Shared" ? "bg-laser-violet text-[#141414]" : "border border-white/15 text-silver-smoke"
                  }`}
                >
                  {e.status}
                </span>
                <span className="font-mono text-[11px] text-silver-smoke">{e.time}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
