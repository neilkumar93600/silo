"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Star, Clock, Users, Trash2, Search, Bell, ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// Every line here maps to something shipped in the dashboard/API today.
// Folders, uploads, sharing and Silvi are covered by other landing sections.
const tools: { name: string; description: string; icon: LucideIcon }[] = [
    {
        name: "Starred",
        description: "Star any file or folder to pin it to the Starred page.",
        icon: Star,
    },
    {
        name: "Recent",
        description: "Your latest uploads, newest first, whichever folder they went into.",
        icon: Clock,
    },
    {
        name: "Shared with me",
        description: "Every file people have shared with you, with the name of who sent it.",
        icon: Users,
    },
    {
        name: "Trash with restore",
        description: "Deleted files and folders wait in Trash until you restore them or empty it yourself.",
        icon: Trash2,
    },
    {
        name: "Search by name",
        description: "Type a name to filter the list you are on: My Drive, a folder, Recent, Starred or Shared.",
        icon: Search,
    },
    {
        name: "Share alerts",
        description: "When someone shares a file with you, it appears in your notifications. You can switch that off in settings.",
        icon: Bell,
    },
];

// Non-uniform stagger (emil): reads as a cascade, not a metronome.
const delays = [0, 0.05, 0.09, 0.15, 0.19, 0.25];

export default function LandingHighlights({ className }: { className?: string }) {
    const reduceMotion = useReducedMotion();

    return (
        <section
            aria-labelledby="highlights-heading"
            className={cn("relative isolate bg-[#141414] border-t border-white/[0.06] px-6 py-20 md:px-12 md:py-28", className)}
        >
            <div aria-hidden className="ambient pointer-events-none absolute inset-0 -z-10" />

            <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
                    <p className="font-mono text-sm text-[#9a9a9a]">_ the everyday parts</p>
                    <h2
                        id="highlights-heading"
                        className="mt-4 text-[40px] md:text-[50px] font-bold leading-[1.05] tracking-[-0.03em] text-white"
                    >
                        Everything else a drive should do.
                    </h2>
                    <p className="mt-5 max-w-[46ch] text-lg leading-[1.5] text-[#bbbbbb]">
                        It all runs in your browser. Nothing to install, no sync client to keep running.
                    </p>
                    <Link
                        href="/signup"
                        className="group mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm text-base text-[#a381ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a381ff]"
                    >
                        <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 after:ease-[var(--ease-out)] group-focus-visible:after:scale-x-100 [@media(pointer:fine)]:group-hover:after:scale-x-100">
                            Create a free account
                        </span>
                        <ArrowRight className="size-4 transition-transform duration-200 ease-[var(--ease-out)] [@media(pointer:fine)]:group-hover:translate-x-1" />
                    </Link>
                </div>

                <ul className="glass divide-y divide-white/[0.08] rounded-[16px] lg:col-span-7">
                    {tools.map((tool, i) => (
                        <motion.li
                            key={tool.name}
                            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0 }}
                            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1], delay: delays[i] }}
                            className="flex gap-5 p-6 md:p-7"
                        >
                            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[rgba(163,129,255,0.3)] bg-[rgba(163,129,255,0.12)] text-[#c9b6ff]">
                                <tool.icon className="size-[18px]" strokeWidth={2} />
                            </span>
                            <div>
                                <h3 className="text-lg font-semibold leading-snug text-[#e5e7e6]">{tool.name}</h3>
                                <p className="mt-1.5 max-w-[52ch] text-base leading-[1.55] text-[#bbbbbb]">{tool.description}</p>
                            </div>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
