"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import type { Variants } from "motion/react";
import { UploadCloud, FolderTree, FileText, ChevronRight, Link2, Sparkles, ArrowRight } from "lucide-react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

// Shared mockup surfaces. Solid tints, no blur: the panel behind already blurs.
const tile = "rounded-[10px] border border-white/10 bg-white/[0.04]";
const chipViolet = "rounded-full border border-[#a381ff]/30 bg-[#a381ff]/12 px-2.5 py-0.5 text-xs font-semibold text-[#c9b6ff]";
const chipNeutral = "rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-xs font-semibold text-[#bbbbbb]";

const steps = [
    {
        label: "Upload",
        heading: "Drop files in, they stream straight to cloud storage.",
        description: "Drag files onto the page or pick them from your device. Uploads go straight from your browser to cloud storage with live progress, so big files never wait on our servers.",
        Mockup: UploadMockup,
    },
    {
        label: "Organize",
        heading: "Nest folders as deep as you need.",
        description: "Create folders, nest them inside each other, and move files between them. Breadcrumbs and a folder tree keep you oriented however deep it gets.",
        Mockup: OrganizeMockup,
    },
    {
        label: "Share",
        heading: "Decide who can open each file.",
        description: "Keep a file private, turn on an unguessable link, or give one person access. Switch any of it off whenever you like.",
        Mockup: ShareMockup,
    },
    {
        label: "Ask Silvi",
        heading: "Manage your files in plain language.",
        description: "Ask Silvi to search, organize, or prepare shares. Anything that deletes or shares waits for your approval first.",
        Mockup: AssistantMockup,
    },
];

const listVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

const rowVariants: Variants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: EASE_OUT } },
};

function UploadMockup() {
    const files = [
        { name: "product-launch.mp4", size: "812 MB", progress: 0.72, status: "72%" },
        { name: "team-offsite.zip", size: "156 MB", progress: 1, status: "Done" },
    ];
    return (
        <div className="space-y-3">
            <div className={tile + " flex items-center justify-between gap-3 p-3.5"}>
                <div className="flex min-w-0 items-center gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[8px] bg-[#a381ff]/12 text-[#c9b6ff]">
                        <UploadCloud className="size-4" />
                    </span>
                    <span className="truncate text-[13px] font-semibold text-[#e5e7e6]">Uploading to cloud storage</span>
                </div>
                <span className={chipViolet + " flex shrink-0 items-center gap-1.5"}>
                    <span className="size-1.5 rounded-full bg-[#a381ff] motion-safe:animate-pulse" />
                    Live
                </span>
            </div>

            <motion.ul initial="hidden" animate="visible" variants={listVariants} className="space-y-2.5">
                {files.map((file) => (
                    <motion.li key={file.name} variants={rowVariants} className={tile + " flex items-center gap-3 p-3.5"}>
                        <span className="grid size-9 shrink-0 place-items-center rounded-[8px] border border-white/10 bg-[#262626] font-mono text-[11px] font-semibold text-[#e5e7e6]">
                            {file.name.split(".").pop()?.toUpperCase()}
                        </span>
                        <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-3">
                                <p className="truncate font-mono text-[13px] text-[#e5e7e6]">{file.name}</p>
                                <span className={"shrink-0 font-mono text-xs " + (file.progress === 1 ? "text-[#bbbbbb]" : "text-[#c9b6ff]")}>
                                    {file.status}
                                </span>
                            </div>
                            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                                <motion.div
                                    className="h-full origin-left rounded-full bg-[#a381ff]"
                                    initial={{ scaleX: 0.04 }}
                                    animate={{ scaleX: file.progress }}
                                    transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.15 }}
                                />
                            </div>
                            <p className="mt-1.5 text-xs text-[#9a9a9a]">{file.size}</p>
                        </div>
                    </motion.li>
                ))}
            </motion.ul>
        </div>
    );
}

function OrganizeMockup() {
    const stats = [
        { Icon: FolderTree, value: "18", label: "Folders" },
        { Icon: FileText, value: "247", label: "Files" },
    ];
    return (
        <div className="space-y-3">
            <motion.ul initial="hidden" animate="visible" variants={listVariants} className="grid grid-cols-2 gap-3">
                {stats.map(({ Icon, value, label }) => (
                    <motion.li key={label} variants={rowVariants} className={tile + " p-4"}>
                        <span className="mb-3 grid size-8 place-items-center rounded-[8px] bg-[#a381ff]/12 text-[#c9b6ff]">
                            <Icon className="size-4" />
                        </span>
                        <p className="text-2xl font-bold leading-none tracking-[-0.02em] text-white">{value}</p>
                        <p className="mt-1.5 text-xs text-[#bbbbbb]">{label}</p>
                    </motion.li>
                ))}
            </motion.ul>
            <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: EASE_OUT, delay: 0.2 }}
                className={tile + " p-4"}
            >
                <p className="text-xs font-semibold text-[#9a9a9a]">Folder path</p>
                <p className="mt-2 flex flex-wrap items-center gap-1 font-mono text-[13px] text-[#e5e7e6]">
                    Design <ChevronRight className="size-3.5 text-[#9a9a9a]" />
                    2026 <ChevronRight className="size-3.5 text-[#9a9a9a]" />
                    <span className="text-[#c9b6ff]">Tokens</span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#bbbbbb]">Three levels deep. Move a file onto any folder in the tree.</p>
            </motion.div>
        </div>
    );
}

function ShareMockup() {
    const people = [
        { who: "Anyone with the link", access: "On", chip: chipViolet },
        { who: "j.rivera@example.com", access: "Can view", chip: chipNeutral },
    ];
    return (
        <div className="space-y-3">
            <div className={tile + " overflow-hidden"}>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                    <span className="truncate text-[13px] font-semibold text-[#e5e7e6]">
                        Who can open <span className="font-mono font-normal">team-offsite.zip</span>
                    </span>
                    <Link2 className="size-4 shrink-0 text-[#c9b6ff]" />
                </div>
                <motion.ul initial="hidden" animate="visible" variants={listVariants} className="space-y-1 p-2">
                    {people.map((row) => (
                        <motion.li key={row.who} variants={rowVariants} className="flex items-center justify-between gap-3 rounded-[8px] px-2 py-2.5">
                            <span className="truncate text-[13px] text-[#e5e7e6]">{row.who}</span>
                            <span className={row.chip + " shrink-0"}>{row.access}</span>
                        </motion.li>
                    ))}
                </motion.ul>
            </div>
            <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: EASE_OUT, delay: 0.24 }}
                className={tile + " flex items-center justify-between gap-3 p-3"}
            >
                <span className="truncate font-mono text-[13px] text-[#bbbbbb]">/s/k7Qx9mP2</span>
                <span className="shrink-0 rounded-full bg-[#a381ff] px-3 py-1 text-xs font-semibold text-[#141414]">Copy link</span>
            </motion.div>
        </div>
    );
}

function AssistantMockup() {
    return (
        <motion.div initial="hidden" animate="visible" variants={listVariants} className="space-y-3">
            <motion.p variants={rowVariants} className="ml-auto w-fit max-w-[85%] rounded-[12px] rounded-br-[4px] bg-white/[0.08] px-3.5 py-2.5 text-[13px] text-[#e5e7e6]">
                Share team-offsite.zip with j.rivera
            </motion.p>
            <motion.div variants={rowVariants} className={tile + " max-w-[92%] p-4"}>
                <div className="mb-2 flex items-center gap-2">
                    <span className="grid size-6 place-items-center rounded-full bg-[#a381ff]/12 text-[#c9b6ff]">
                        <Sparkles className="size-3.5" />
                    </span>
                    <span className="text-xs font-semibold text-[#e5e7e6]">Silvi</span>
                </div>
                <p className="text-[13px] leading-relaxed text-[#bbbbbb]">
                    This gives <span className="font-mono text-[#e5e7e6]">j.rivera@example.com</span> view access to team-offsite.zip. Go ahead?
                </p>
                <div className="mt-3 flex gap-2">
                    <span className="rounded-full bg-[#a381ff] px-3 py-1 text-xs font-semibold text-[#141414]">Approve</span>
                    <span className={chipNeutral + " py-1"}>Cancel</span>
                </div>
            </motion.div>
            <motion.p variants={rowVariants} className="text-xs text-[#9a9a9a]">Nothing changes until you approve.</motion.p>
        </motion.div>
    );
}

export default function LandingHowItWorks({ className }: { className?: string }) {
    const [activeTab, setActiveTab] = useState(0);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const step = steps[activeTab];

    // WAI-ARIA tabs: arrows move between tabs, Home/End jump to the ends.
    const onTabKeyDown = (e: React.KeyboardEvent) => {
        const moves: Record<string, number> = { ArrowRight: activeTab + 1, ArrowLeft: activeTab - 1, Home: 0, End: steps.length - 1 };
        if (!(e.key in moves)) return;
        e.preventDefault();
        const next = (moves[e.key] + steps.length) % steps.length;
        setActiveTab(next);
        tabRefs.current[next]?.focus();
    };

    return (
        <section
            id="how-it-works"
            aria-labelledby="how-heading"
            className={"relative isolate overflow-hidden border-t border-white/[0.06] bg-[#141414] px-5 py-20 font-sans sm:px-8 md:px-12 md:py-28 " + (className ?? "")}
        >
            <div aria-hidden="true" className="ambient pointer-events-none absolute inset-0 -z-10" />
            <MotionConfig reducedMotion="user">
                <div className="mx-auto max-w-[1200px]">
                    <div className="mx-auto mb-12 max-w-[680px] text-center md:mb-16">
                        <h2 id="how-heading" className="text-[34px] font-bold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl md:text-[56px]">
                            From upload to <span className="text-[#a381ff]">shared</span>,<br className="hidden sm:inline" /> in four clean steps
                        </h2>
                        <p className="mx-auto mt-5 max-w-[52ch] text-base leading-[1.55] text-[#bbbbbb] sm:text-lg">
                            No settings to hunt for. Four steps, and every one of them keeps your files private until you say otherwise.
                        </p>
                    </div>

                    {/* Phone: 2x2 grid of pills. sm and up: one centered pill bar. */}
                    <div
                        role="tablist"
                        aria-label="How Silo works, step by step"
                        onKeyDown={onTabKeyDown}
                        className="glass-strong mx-auto grid w-full grid-cols-2 gap-1.5 rounded-[24px] p-1.5 sm:flex sm:w-fit sm:rounded-full"
                    >
                        {steps.map((s, i) => {
                            const selected = i === activeTab;
                            return (
                                <button
                                    key={s.label}
                                    ref={(el) => { tabRefs.current[i] = el; }}
                                    type="button"
                                    role="tab"
                                    id={"how-tab-" + i}
                                    aria-selected={selected}
                                    aria-controls="how-panel"
                                    tabIndex={selected ? 0 : -1}
                                    onClick={() => setActiveTab(i)}
                                    className={
                                        "relative flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-[15px] font-semibold transition-[color,background-color,transform] duration-200 ease-[var(--ease-out)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a381ff] md:px-5 " +
                                        (selected ? "text-[#141414]" : "text-[#bbbbbb] hover:bg-white/[0.06] hover:text-[#e5e7e6]")
                                    }
                                >
                                    {selected && (
                                        <motion.span
                                            layoutId="how-tab-pill"
                                            aria-hidden="true"
                                            className="absolute inset-0 rounded-full bg-[#a381ff]"
                                            transition={{ duration: 0.3, ease: EASE_IN_OUT }}
                                        />
                                    )}
                                    <span className="relative font-mono text-xs">{"0" + (i + 1)}</span>
                                    <span className="relative">{s.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div
                        role="tabpanel"
                        id="how-panel"
                        aria-labelledby={"how-tab-" + activeTab}
                        className="glass mt-4 grid grid-cols-1 rounded-[16px] p-5 sm:p-8 lg:min-h-[480px] lg:p-14"
                    >
                        {/* Old and new step share one grid cell, so the panel never collapses mid-swap. */}
                        <AnimatePresence initial={false}>
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.3, ease: EASE_OUT } }}
                                exit={{ opacity: 0, filter: "blur(4px)", transition: { duration: 0.15, ease: EASE_OUT } }}
                                className="col-start-1 row-start-1 grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-16"
                            >
                                <div className="flex flex-col items-start gap-5">
                                    <span className="badge-harvest px-3 py-1 font-mono text-xs">{"Step 0" + (activeTab + 1) + " of 04"}</span>
                                    <h3 className="text-[26px] font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-3xl md:text-[34px]">
                                        {step.heading}
                                    </h3>
                                    <p className="max-w-[46ch] text-base leading-[1.6] text-[#bbbbbb]">{step.description}</p>
                                    <a
                                        href="/signup"
                                        className="btn-primary-harvest group mt-2 inline-flex min-h-[44px] items-center gap-2 px-6 py-3 text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a381ff]"
                                    >
                                        Create a free account
                                        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5" />
                                    </a>
                                </div>

                                {/* Illustration only: the text column carries the meaning. */}
                                <div aria-hidden="true" className="mx-auto w-full max-w-[500px] rounded-[12px] border border-white/10 bg-[#141414]/60 p-4 sm:p-6">
                                    <step.Mockup />
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </MotionConfig>
        </section>
    );
}
