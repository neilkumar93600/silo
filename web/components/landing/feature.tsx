"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
// ponytail: lucide over the custom Upload/Link/Sparkle icons, which hardcode #fa5d00 and #fee3b5.
import { Link2, Lock, Sparkles, Upload } from "lucide-react";
import { VaultIcon } from "@/components/icons";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

// Demo of the uploader. Sizes and progress are illustrative, not live data.
const UPLOADS = [
    { tab: "Video", label: "launch-cut.mp4", size: "812 MB", progress: 0.72 },
    { tab: "Archive", label: "offsite-photos.zip", size: "156 MB", progress: 1 },
    { tab: "PDF", label: "brand-guide.pdf", size: "4.2 MB", progress: 1 },
];

// Per-chunk throughput (0 to 1). Each upload reads the same samples from its own offset.
const SAMPLES = [
    0.58, 0.42, 0.71, 0.49, 0.65, 0.38, 0.74, 0.55, 0.61, 0.44, 0.69, 0.52,
    0.63, 0.47, 0.72, 0.4, 0.66, 0.5, 0.57, 0.45, 0.68, 0.36, 0.6, 0.53,
];
const OFFSETS = [0, 7, 15];

const SHARES = [
    { file: "offsite-photos.zip", who: "Anyone with the link", state: "Link on", on: true },
    { file: "launch-cut.mp4", who: "j.rivera only", state: "Can view", on: true },
    { file: "brand-guide.pdf", who: "Link switched off", state: "Off", on: false },
];

const TINT_CHIP = "bg-[rgba(163,129,255,0.12)] border border-[rgba(163,129,255,0.3)] text-[#c9b6ff]";

function Panel({
    title,
    description,
    icon,
    delay,
    wide = false,
    className = "",
    children,
}: {
    title: string;
    description: string;
    icon: React.ReactNode;
    delay: number;
    wide?: boolean;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.5, delay, ease: EASE_OUT }}
            className={
                "reveal glass rounded-[16px] p-5 sm:p-7 flex flex-col " +
                (wide ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12 " : "") +
                className
            }
        >
            <div className="flex items-center gap-3">
                <span aria-hidden="true" className={"size-10 shrink-0 rounded-full grid place-items-center " + TINT_CHIP}>
                    {icon}
                </span>
                <h3 className="text-[20px] sm:text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-white">{title}</h3>
            </div>
            <p className="mt-3 max-w-[42ch] text-base leading-[1.55] text-[#bbbbbb]">{description}</p>
            <div className={"mt-6 flex-1 flex flex-col " + (wide ? "lg:mt-0 lg:col-start-2 lg:row-start-1 lg:row-span-2" : "")}>
                {children}
            </div>
        </motion.div>
    );
}

function UploadDemo() {
    const [active, setActive] = useState(0);
    const barsRef = useRef<HTMLDivElement>(null);
    const inView = useInView(barsRef, { once: true, amount: 0.3 });
    const upload = UPLOADS[active];
    const sent = Math.round(SAMPLES.length * upload.progress);

    return (
        <div className="flex-1 flex flex-col rounded-[12px] border border-white/[0.08] bg-black/25 p-4 sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div role="group" aria-label="Sample uploads" className="flex gap-2">
                    {UPLOADS.map((u, i) => {
                        const on = active === i;
                        return (
                            <button
                                key={u.tab}
                                type="button"
                                onClick={() => setActive(i)}
                                aria-pressed={on}
                                className={
                                    "h-11 px-4 sm:px-5 rounded-full border font-[family-name:var(--font-button)] text-[14px] font-semibold transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-out)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a381ff] " +
                                    (on
                                        ? "bg-[#a381ff] border-[#a381ff] text-[#141414]"
                                        : "bg-white/[0.06] border-white/[0.14] text-[#e5e7e6] hover:bg-white/[0.12] hover:border-white/25")
                                }
                            >
                                {u.tab}
                            </button>
                        );
                    })}
                </div>
                <div aria-live="polite" className="sm:text-right">
                    <p className="font-mono text-[13px] text-[#bbbbbb]">{upload.label}</p>
                    <p className="mt-1 text-[28px] font-bold leading-none tracking-[-0.02em] text-white">{upload.size}</p>
                    <p className="mt-2 font-mono text-[13px] text-[#c9b6ff]">
                        {upload.progress < 1 ? Math.round(upload.progress * 100) + "% uploaded" : "Uploaded"}
                    </p>
                </div>
            </div>

            {/* One bar per chunk: violet is sent, grey stubs are still to go. Transform only. */}
            <div
                ref={barsRef}
                aria-hidden="true"
                className="mt-8 flex-1 min-h-[150px] sm:min-h-[200px] flex items-end gap-[3px] sm:gap-1.5"
            >
                {SAMPLES.map((_, i) => {
                    const done = i < sent;
                    const h = done ? SAMPLES[(i + OFFSETS[active]) % SAMPLES.length] : 0.12;
                    return (
                        <div
                            key={i}
                            className={
                                "flex-1 self-stretch origin-bottom rounded-t-[2px] transition-[transform,background-color] duration-[450ms] ease-[var(--ease-out)] motion-reduce:transition-none " +
                                (done ? "bg-[#a381ff]" : "bg-white/15")
                            }
                            style={{
                                transform: "scaleY(" + (inView ? h : 0.04) + ")",
                                transitionDelay: i * 14 + (i % 3) * 9 + "ms",
                            }}
                        />
                    );
                })}
            </div>
        </div>
    );
}

export default function LandingFeatures({ className }: { className?: string }) {
    return (
        <section
            id="features"
            aria-labelledby="features-heading"
            className={
                "relative isolate overflow-hidden bg-background border-t border-border py-20 sm:py-24 lg:py-32 px-5 sm:px-8 md:px-12 font-sans " +
                (className || "")
            }
        >
            <div aria-hidden="true" className="ambient pointer-events-none absolute inset-0 -z-10" />

            <div className="max-w-[1200px] mx-auto">
                <div className="mb-12 lg:mb-16 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:items-end">
                    <motion.h2
                        id="features-heading"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0 }}
                        transition={{ duration: 0.55, ease: EASE_OUT }}
                        className="reveal text-[38px] sm:text-[48px] lg:text-[60px] font-bold leading-[1.02] tracking-[-0.03em] text-white"
                    >
                        Fast to upload, quiet until you share
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0 }}
                        transition={{ duration: 0.55, delay: 0.07, ease: EASE_OUT }}
                        className="reveal max-w-[46ch] text-base sm:text-lg leading-[1.55] text-[#bbbbbb]"
                    >
                        Nothing leaves your vault on its own. Big uploads go straight to storage, Silvi handles the busywork, and a file only opens up when you say so.
                    </motion.p>
                </div>

                {/* Bento: big upload panel left, share and Silvi stacked right, privacy strip under both. */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
                    <Panel
                        title="Built for big files"
                        description="Uploads go from your browser straight to cloud storage, so an 800 MB video moves as fast as your connection allows."
                        icon={<Upload size={18} />}
                        delay={0}
                        className="md:col-span-2 lg:col-span-7 lg:row-span-2"
                    >
                        <UploadDemo />
                    </Panel>

                    <Panel
                        title="Share, exactly how you want"
                        description="Open a file to anyone with the link, or to one named person. Either switches off the moment you change your mind."
                        icon={<Link2 size={18} />}
                        delay={0.06}
                        className="lg:col-span-5"
                    >
                        <ul className="flex flex-col gap-2">
                            {SHARES.map((s) => (
                                <li
                                    key={s.file}
                                    className="flex items-center justify-between gap-3 rounded-[12px] border border-white/[0.08] bg-white/[0.05] px-4 py-3"
                                >
                                    <div className="min-w-0">
                                        <p className="truncate font-mono text-[13px] text-[#e5e7e6]">{s.file}</p>
                                        <p className="mt-0.5 text-[13px] text-[#bbbbbb]">{s.who}</p>
                                    </div>
                                    <span
                                        className={
                                            "shrink-0 rounded-full px-3 py-1 text-[12px] font-semibold " +
                                            (s.on ? TINT_CHIP : "bg-white/[0.06] border border-white/[0.12] text-[#bbbbbb]")
                                        }
                                    >
                                        {s.state}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Panel>

                    <Panel
                        title="Ask Silvi"
                        description="Type what you need: find a file, tidy a folder, share something. Silvi asks before it trashes or shares anything."
                        icon={<Sparkles size={18} />}
                        delay={0.13}
                        className="lg:col-span-5"
                    >
                        <ul className="flex flex-col gap-2.5 text-[14px] leading-[1.45] text-[#e5e7e6]">
                            <li className="self-end max-w-[85%] rounded-[14px] rounded-br-[4px] bg-white/[0.08] px-3.5 py-2">
                                <span className="sr-only">You: </span>move <span className="font-mono text-[13px]">offsite-photos.zip</span> to /Events
                            </li>
                            <li className="flex max-w-[90%] items-start gap-2">
                                <Sparkles aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-[#a381ff]" />
                                <span><span className="sr-only">Silvi: </span>Done. It&apos;s in /Events now.</span>
                            </li>
                            <li className="self-end max-w-[85%] rounded-[14px] rounded-br-[4px] bg-white/[0.08] px-3.5 py-2">
                                <span className="sr-only">You: </span>trash <span className="font-mono text-[13px]">old-draft.docx</span>
                            </li>
                            <li className="flex max-w-[90%] items-start gap-2">
                                <Sparkles aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-[#a381ff]" />
                                <span>
                                    <span className="sr-only">Silvi: </span>That moves it to trash. Go ahead?
                                    <span className={"mt-2 flex w-fit rounded-full px-3 py-1 text-[12px] font-semibold " + TINT_CHIP}>
                                        Waiting for your OK
                                    </span>
                                </span>
                            </li>
                        </ul>
                    </Panel>

                    <Panel
                        title="Private by default"
                        description="Nothing you upload is visible to anyone else until you share it. There is no public folder, and no link until you make one."
                        icon={<VaultIcon size={18} aria-hidden="true" />}
                        delay={0.19}
                        wide
                        className="md:col-span-2 lg:col-span-12"
                    >
                        {/* The file under frost: a static CSS blur, no extra backdrop-filter layer. */}
                        <div className="relative h-[150px] sm:h-[170px] overflow-hidden rounded-[12px] border border-white/[0.08] bg-[#262626]">
                            <div aria-hidden="true" className="absolute inset-0 scale-110 blur-[16px]">
                                <div className="absolute left-[8%] top-[16%] h-[62%] w-[36%] rounded-[10px] bg-[#a381ff]/45" />
                                <div className="absolute right-[10%] top-[12%] h-[34%] w-[42%] rounded-[10px] bg-[#e5e7e6]/20" />
                                <div className="absolute right-[18%] bottom-[12%] h-[28%] w-[28%] rounded-[10px] bg-[#a381ff]/25" />
                            </div>
                            <div className="absolute inset-0 grid place-items-center px-4">
                                <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#141414]/85 px-4 py-2 text-[14px] font-semibold text-[#e5e7e6]">
                                    <Lock aria-hidden="true" size={15} className="text-[#c9b6ff]" />
                                    Only you can see this
                                </span>
                            </div>
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-3 font-mono text-[13px]">
                            <span className="truncate text-[#e5e7e6]">passport-scan.pdf</span>
                            <span className="shrink-0 text-[#bbbbbb]">No link yet</span>
                        </div>
                    </Panel>
                </div>
            </div>
        </section>
    );
}
