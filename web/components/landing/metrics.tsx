"use client";

import { motion, useReducedMotion } from "motion/react";
import { Lock } from "lucide-react";

// Only claims the code backs up: private-by-default files, 5 GB free,
// revocable share links, presigned direct uploads (never buffered on our servers).
const facts = [
    { index: "02", value: "5 GB", label: "Free storage to start, no card required." },
    { index: "03", value: "1 click", label: "Turns a share link off for everyone who has it." },
    { index: "04", value: "Direct", label: "Uploads travel from your browser straight to storage, never through our servers." },
];

const EASE = [0.23, 1, 0.32, 1] as const;

// Contrast (WCAG), worst case = .glass over the brightest .ambient spot (~#322c32):
// #fff 13.6, #e5e7e6 10.9, #bbbbbb 7.1, #9a9a9a 4.8, #c9b6ff on badge tint 6.3.
export default function LandingMetrics({ className }: { className?: string }) {
    // Reduced motion: same hidden start (keeps SSR markup stable), but it snaps
    // to visible with no movement or blur. amount 0 so the observer always fires.
    const reduce = useReducedMotion();
    const t = (delay = 0, duration = 0.5) =>
        reduce ? { duration: 0 } : { duration, delay, ease: EASE };
    const inView = { once: true, amount: 0 } as const;

    return (
        <section
            aria-labelledby="facts-heading"
            className={"relative isolate w-full overflow-hidden bg-[#1e1e1e] py-20 md:py-28 font-sans border-t border-white/[0.08] " + (className || "")}
        >
            <div aria-hidden="true" className="ambient pointer-events-none absolute inset-0 -z-10" />

            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="mb-10 md:mb-14 grid md:grid-cols-[1fr_auto] gap-5 md:gap-12 md:items-end">
                    <motion.h2
                        id="facts-heading"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={inView}
                        transition={t()}
                        className="reveal font-sans font-bold text-[40px] md:text-[56px] leading-[1] tracking-[-0.03em] text-white"
                    >
                        What you get on day one
                    </motion.h2>
                    <p className="text-[16px] leading-[1.55] text-[#bbbbbb] max-w-sm">
                        No setup and no plan to pick. All four hold from your first upload.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-3 md:gap-4">
                    {/* The statement fact: the product's whole promise, set large. */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={inView}
                        transition={t(0.04, 0.6)}
                        className="reveal glass rounded-[16px] lg:col-span-7 p-7 md:p-10 flex flex-col justify-between gap-12 min-h-[300px] md:min-h-[400px]"
                    >
                        <div className="flex items-center justify-between gap-4">
                            <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#9a9a9a]">01 / Default</span>
                            <span className="badge-harvest inline-flex items-center gap-1.5 px-3 py-1 text-[13px]">
                                <Lock aria-hidden="true" className="size-3.5" strokeWidth={2.25} />
                                Only you
                            </span>
                        </div>
                        <div>
                            {/* Signature verb: the word frosts in, then sharpens. */}
                            <motion.p
                                initial={{ opacity: 0, filter: "blur(10px)" }}
                                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                                viewport={inView}
                                transition={t(0.12, 0.7)}
                                className="reveal font-bold text-white text-[72px] sm:text-[96px] lg:text-[128px] leading-[0.9] tracking-[-0.04em]"
                            >
                                Private
                            </motion.p>
                            <p className="mt-5 max-w-[36ch] text-[17px] md:text-[18px] leading-[1.5] text-[#e5e7e6]">
                                Every upload starts visible only to you. Sharing is a choice you make one file at a time.
                            </p>
                        </div>
                    </motion.div>

                    {/* Three supporting facts on one frosted panel, split by hairlines. */}
                    <motion.ul
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={inView}
                        transition={t(0.1, 0.6)}
                        className="reveal glass rounded-[16px] lg:col-span-5 grid auto-rows-fr divide-y divide-white/10"
                    >
                        {facts.map((fact) => (
                            <li
                                key={fact.value}
                                className="p-7 md:px-8 grid sm:grid-cols-[9rem_1fr] gap-x-6 gap-y-3 sm:items-end content-center"
                            >
                                <div className="flex flex-col gap-2">
                                    <span className="font-mono text-[12px] text-[#9a9a9a]">{fact.index}</span>
                                    <span className="font-bold text-white text-[40px] md:text-[44px] leading-none tracking-[-0.03em] whitespace-nowrap">
                                        {fact.value}
                                    </span>
                                </div>
                                <p className="text-[16px] leading-[1.5] text-[#bbbbbb] max-w-[30ch]">{fact.label}</p>
                            </li>
                        ))}
                    </motion.ul>
                </div>
            </div>
        </section>
    );
}
