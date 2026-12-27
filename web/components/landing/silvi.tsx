"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    Search,
    HardDrive,
    FolderTree,
    Share2,
    CheckIcon,
    XIcon,
    ShieldCheck,
    CheckCircle2,
    FolderCheck,
    ArrowUp,
    type LucideIcon,
} from "lucide-react";
import { SilviOrb, type ExtendedSilviStatus } from "@/components/assistant/silvi-orb";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type Decision = "approved" | "cancelled" | null;

interface Scenario {
    id: string;
    label: string;
    hint: string;
    icon: LucideIcon;
    status: ExtendedSilviStatus;
    statusBadge: string;
    userQuery: string;
    renderResponse: (decision: Decision, decide: (d: Decision) => void) => React.ReactNode;
}

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a381ff]";

function FileRow({ type, name, meta }: { type: string; name: string; meta: string }) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2">
            <div className="flex min-w-0 items-center gap-2">
                <span className="rounded-full bg-[rgba(163,129,255,0.12)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#c9b6ff]">
                    {type}
                </span>
                <span className="truncate font-mono text-[13px] text-[#e5e7e6]">{name}</span>
            </div>
            <span className="font-mono text-xs text-[#bbbbbb]">{meta}</span>
        </div>
    );
}

const scenarios: Scenario[] = [
    {
        id: "search",
        label: "Find files",
        hint: "Search by what you remember",
        icon: Search,
        status: "thinking",
        statusBadge: "Searching",
        userQuery: "Find my Q3 invoices and tax filings from last quarter",
        renderResponse: () => (
            <div className="space-y-2.5">
                <p>Found 2 files matching &ldquo;Q3 invoices&rdquo;:</p>
                <div className="space-y-1.5">
                    <FileRow type="XLS" name="q3-invoices-final.xlsx" meta="1.1 MB · Private" />
                    <FileRow type="PDF" name="tax-filings-q3.pdf" meta="3.4 MB · Private" />
                </div>
            </div>
        ),
    },
    {
        id: "storage",
        label: "Check storage",
        hint: "See what uses your space",
        icon: HardDrive,
        status: "typing",
        statusBadge: "Reading storage",
        userQuery: "What's taking up the most space in my vault?",
        renderResponse: () => (
            <div className="space-y-2.5">
                <p>You are using 1.4 GB. The two biggest groups:</p>
                <div className="space-y-1.5">
                    {[
                        ["Videos", "812 MB · 58%"],
                        ["Archives", "156 MB · 11%"],
                    ].map(([kind, size]) => (
                        <div
                            key={kind}
                            className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.04] px-3 py-2"
                        >
                            <span className="flex items-center gap-2 text-[#e5e7e6]">
                                <span className="size-2 rounded-full bg-[#a381ff]" />
                                {kind}
                            </span>
                            <span className="font-mono text-[13px] font-semibold text-[#c9b6ff]">{size}</span>
                        </div>
                    ))}
                </div>
                <p className="text-[13px] text-[#bbbbbb]">
                    Largest file: <span className="font-mono text-[#e5e7e6]">launch-demo.mov</span> (412 MB)
                </p>
            </div>
        ),
    },
    {
        id: "guard",
        label: "Approve a share",
        hint: "Nothing goes public on its own",
        icon: Share2,
        status: "checking",
        statusBadge: "Waiting for you",
        userQuery: "Make team-offsite.zip public and share it with j.rivera@company.com",
        renderResponse: (decision, decide) => (
            <div className="flex flex-col gap-3 rounded-lg border border-[#a381ff]/40 bg-[rgba(163,129,255,0.08)] p-3.5">
                <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 shrink-0 rounded-full bg-[rgba(163,129,255,0.14)] p-1.5 text-[#c9b6ff]">
                        <ShieldCheck className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="font-semibold text-[#e5e7e6]">Needs your approval</p>
                        <p className="mt-0.5 text-[#bbbbbb]">
                            Make <code className="font-mono text-[13px] text-[#c9b6ff]">team-offsite.zip</code> public
                            and share it with <span className="break-all text-[#e5e7e6]">j.rivera@company.com</span>.
                        </p>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-3">
                    {decision === null ? (
                        <div className="flex flex-wrap items-center gap-2">
                            {/* ponytail: global .btn-primary-harvest = violet fill, #141414 label, bone flood on hover, scale .97 on press */}
                            <button
                                type="button"
                                onClick={() => decide("approved")}
                                className={"btn-primary-harvest inline-flex min-h-11 items-center gap-1.5 px-4 text-sm " + focusRing}
                            >
                                <CheckIcon className="size-4" aria-hidden />
                                Approve
                            </button>
                            <button
                                type="button"
                                onClick={() => decide("cancelled")}
                                className={
                                    "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 font-[family-name:var(--font-button)] text-sm font-semibold text-[#e5e7e6] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-white/25 hover:bg-white/[0.14] active:scale-[0.97] " +
                                    focusRing
                                }
                            >
                                <XIcon className="size-4" aria-hidden />
                                Cancel
                            </button>
                        </div>
                    ) : decision === "approved" ? (
                        <p className="flex items-start gap-2 text-[#e5e7e6]">
                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#4ade80]" aria-hidden />
                            Done. team-offsite.zip is public and shared with j.rivera@company.com. You can make it private again anytime.
                        </p>
                    ) : (
                        <p className="flex items-start gap-2 text-[#e5e7e6]">
                            <XIcon className="mt-0.5 size-4 shrink-0 text-[#bbbbbb]" aria-hidden />
                            Cancelled. team-offsite.zip is still private and not shared.
                        </p>
                    )}
                </div>
            </div>
        ),
    },
    {
        id: "organize",
        label: "Tidy folders",
        hint: "Move files where they belong",
        icon: FolderTree,
        status: "success",
        statusBadge: "Done",
        userQuery: "Move all Figma exports and design tokens into a Design System folder",
        renderResponse: () => (
            <div className="flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/[0.04] p-3.5">
                <span className="mt-0.5 shrink-0 rounded-full bg-[rgba(163,129,255,0.14)] p-1.5 text-[#c9b6ff]">
                    <FolderCheck className="size-4" aria-hidden />
                </span>
                <div>
                    <p className="font-semibold text-[#e5e7e6]">Moved 5 files into /Design System</p>
                    <p className="mt-0.5 text-[#bbbbbb]">Created the folder and moved the files. Nothing was re-uploaded.</p>
                </div>
            </div>
        ),
    },
];

export default function LandingSilvi({ className }: { className?: string }) {
    const [selectedId, setSelectedId] = useState("guard");
    const [decision, setDecision] = useState<Decision>(null);
    const index = Math.max(0, scenarios.findIndex((s) => s.id === selectedId));
    const active = scenarios[index];

    const select = (id: string) => {
        setSelectedId(id);
        setDecision(null);
    };

    const status: ExtendedSilviStatus =
        decision === "approved" ? "success" : decision === "cancelled" ? "idle" : active.status;
    const badge = decision === "approved" ? "Done" : decision === "cancelled" ? "Cancelled" : active.statusBadge;

    return (
        <section
            aria-labelledby="silvi-heading"
            className={"relative overflow-hidden border-t border-white/[0.06] bg-[#1e1e1e] px-6 py-24 md:px-12 md:py-32 " + (className || "")}
        >
            <div aria-hidden className="ambient pointer-events-none absolute inset-0" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
                {/* Left: copy and example switcher */}
                <div className="flex flex-col lg:col-span-5">
                    <span className="badge-harvest mb-5 inline-flex w-fit items-center gap-2 px-3 py-1 text-xs">
                        <SilviOrb status={status} size={16} showGlow={false} interactive={false} />
                        Silvi, the Silo assistant
                    </span>

                    <h2
                        id="silvi-heading"
                        className="mb-5 text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-[#e5e7e6] md:text-5xl"
                    >
                        Your vault, managed <span className="text-[#a381ff]">in plain language.</span>
                    </h2>

                    <p className="mb-8 max-w-[60ch] text-base leading-relaxed text-[#bbbbbb]">
                        Silvi is the assistant inside Silo. Ask it to find files, explain what is using your space, or tidy
                        folders. Anything that deletes, shares or makes a file public waits for you to approve it.
                    </p>

                    <p id="silvi-examples" className="mb-3 text-sm font-semibold text-[#bbbbbb]">
                        Try an example
                    </p>
                    <div role="group" aria-labelledby="silvi-examples" className="grid grid-cols-2 gap-2.5">
                        {scenarios.map((scenario) => {
                            const selected = scenario.id === active.id;
                            const Icon = scenario.icon;
                            return (
                                <button
                                    key={scenario.id}
                                    type="button"
                                    aria-pressed={selected}
                                    onClick={() => select(scenario.id)}
                                    className={
                                        "flex min-h-14 items-center gap-3 rounded-lg border p-3 text-left transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] " +
                                        focusRing +
                                        " " +
                                        (selected
                                            ? "border-[#a381ff]/60 bg-[rgba(163,129,255,0.12)]"
                                            : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.08]")
                                    }
                                >
                                    <span
                                        className={
                                            "flex size-8 shrink-0 items-center justify-center rounded-full " +
                                            (selected ? "bg-[#a381ff] text-[#141414]" : "bg-white/[0.06] text-[#bbbbbb]")
                                        }
                                    >
                                        <Icon size={16} aria-hidden />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-sm font-semibold text-[#e5e7e6]">{scenario.label}</span>
                                        <span className="hidden text-xs text-[#bbbbbb] sm:block">{scenario.hint}</span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Right: frosted chat panel */}
                <div className="relative lg:col-span-7">
                    {/* Local light under the panel so the frost has something to blur */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute -inset-10 bg-[radial-gradient(closest-side,rgba(163,129,255,0.16),transparent)]"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0 }}
                        transition={{ duration: 0.5, ease: EASE_OUT }}
                        className="glass-strong relative overflow-hidden rounded-lg"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
                            <div className="flex min-w-0 items-center gap-3">
                                <SilviOrb status={status} size={36} showGlow={false} showRings interactive={false} />
                                <div className="min-w-0">
                                    <p className="text-sm font-bold text-[#e5e7e6]">Silvi</p>
                                    <p className="text-xs text-[#bbbbbb]">Example conversation</p>
                                </div>
                            </div>
                            <span className="badge-harvest shrink-0 px-2.5 py-1 font-mono text-xs">{badge}</span>
                        </div>

                        {/* Conversation */}
                        <div aria-live="polite" className="flex min-h-[360px] flex-col justify-center p-5 sm:p-6">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={active.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE_OUT } }}
                                    exit={{ opacity: 0, y: -6, transition: { duration: 0.15, ease: EASE_OUT } }}
                                    className="space-y-4 text-sm leading-relaxed"
                                >
                                    <div className="flex justify-end pl-8">
                                        <p className="max-w-[90%] rounded-2xl rounded-tr-md border border-[#a381ff]/30 bg-[rgba(163,129,255,0.14)] px-4 py-3 text-[#e5e7e6]">
                                            {active.userQuery}
                                        </p>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 shrink-0">
                                            <SilviOrb status={status} size={28} showGlow={false} interactive={false} />
                                        </div>
                                        <div className="min-w-0 flex-1 rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.04] p-4 text-[#e5e7e6]">
                                            {active.renderResponse(decision, setDecision)}
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Input bar (static sample; send plays the next example) */}
                        <div className="flex items-center gap-3 border-t border-white/10 p-4">
                            <div className="flex min-h-11 flex-1 items-center justify-between gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm text-[#bbbbbb]">
                                <span className="truncate">Ask Silvi to find, move or share a file</span>
                                <kbd className="hidden shrink-0 font-mono text-xs text-[#bbbbbb] pointer-fine:inline">
                                    Ctrl / ⌘ J
                                </kbd>
                            </div>
                            <button
                                type="button"
                                aria-label="Send to Silvi"
                                onClick={() => select(scenarios[(index + 1) % scenarios.length].id)}
                                className={"btn-primary-harvest flex size-11 shrink-0 items-center justify-center " + focusRing}
                            >
                                <ArrowUp size={18} aria-hidden />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
