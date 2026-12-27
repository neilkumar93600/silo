"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Lock, Menu, X } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
    { label: "Features", href: "#features" },
    { label: "Silvi", href: "#silvi" },
    { label: "How it works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
];

// One focus ring for every control in the hero.
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a381ff]";
const CONTAINER = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const BARS = [34, 48, 42, 60, 55, 72, 88];

function useMedia(query: string) {
    const subscribe = useCallback(
        (onChange: () => void) => {
            const mql = window.matchMedia(query);
            mql.addEventListener("change", onChange);
            return () => mql.removeEventListener("change", onChange);
        },
        [query],
    );
    return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

function Animate({
    children,
    delay = 0,
    className = "",
    direction = "up",
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
    direction?: "up" | "down" | "scale" | "rise";
}) {
    // Keyframes live in globals.css with `both` fill, so no opacity-0 here:
    // with reduced motion or no CSS animation the content is simply visible.
    // Never wrap a glass panel in this: an ancestor at opacity < 1 cuts the
    // panel's backdrop blur until the fade ends.
    const directionClass = {
        up: "animate-fade-in-up",
        down: "animate-fade-down",
        scale: "animate-fade-scale-flat",
        rise: "animate-rise-in",
    }[direction];

    return (
        <div className={`${directionClass} ${className}`} style={{ animationDelay: `${delay}ms` }}>
            {children}
        </div>
    );
}

function HeroMedia() {
    // Green ridges under a misty sky (Andrew Ridley, Unsplash License; placeholder until real art).
    // The <img> is the LCP. A slow drift keeps the frame alive at rest; off with reduced motion.
    return (
        <div aria-hidden="true" className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element -- LCP image: exact bytes, fetchpriority high */}
            <img
                src="/hero/green-1800.webp"
                srcSet="/hero/green-1200.webp 1200w, /hero/green-1800.webp 1800w, /hero/green-2400.webp 2400w"
                sizes="100vw"
                alt=""
                width={2400}
                height={1350}
                fetchPriority="high"
                className="hero-drift absolute inset-0 size-full object-cover object-[62%_50%]"
            />
            {/* Sky scrim, green-black so the greens stay vivid. Top 0.66 over the brightest mist (~#d0d4d2)
                gives ~#4c4f4d: violet eyebrow 4.7:1, white 8:1. Body copy sits over the ridge (dark green),
                so the scrim can thin out from the middle down. */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,16,12,0.66)_0%,rgba(8,16,12,0.56)_30%,rgba(8,16,12,0.45)_55%,rgba(8,16,12,0.1)_80%,rgba(8,16,12,0.3)_100%)]" />
            {/* Bottom fade into the #1e1e1e canvas, so the full-bleed photo has no hard edge. */}
            <div className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-b from-transparent to-[#1e1e1e]" />
        </div>
    );
}

function ShareCard() {
    // Signature "frost and clear": a private file sits behind frost; flipping
    // the switch clears the frost and draws the link in. Cycles slowly at rest,
    // pauses on hover/focus, hands over to the visitor on first click.
    const reduceMotion = useMedia("(prefers-reduced-motion: reduce)");
    const [shared, setShared] = useState(false);
    const [held, setHeld] = useState(false);
    const [userDriven, setUserDriven] = useState(false);

    useEffect(() => {
        if (held || userDriven || reduceMotion) return;
        const id = window.setTimeout(() => setShared((v) => !v), shared ? 2600 : 3400);
        return () => window.clearTimeout(id);
    }, [shared, held, userDriven, reduceMotion]);

    // Clearing is the enter (slower), frosting over is the exit (faster).
    const dur = { transitionDuration: shared ? "420ms" : "260ms" };
    const ease = "ease-[var(--ease-out)] motion-reduce:transition-none";

    return (
        <div
            onPointerEnter={() => setHeld(true)}
            onPointerLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
            // Extra tint over .glass-strong so #bbbbbb meta stays above 4.5:1 with a white cloud behind.
            style={{ backgroundColor: "rgba(20, 20, 20, 0.8)", animationDelay: "350ms" }}
            className="glass-strong animate-fade-scale-flat w-full max-w-[440px] rounded-[16px] p-4 sm:p-5"
        >
            <div aria-hidden="true" className="relative aspect-[16/9] overflow-hidden rounded-[12px] border border-white/10 bg-[#262626]">
                <div
                    className={cn("absolute inset-0 flex flex-col justify-between p-4 sm:p-5 transition-[filter,transform]", ease)}
                    style={{ ...dur, filter: shared ? "blur(0px)" : "blur(18px)", transform: shared ? "none" : "scale(1.08)" }}
                >
                    <p className="font-sans text-[18px] font-bold leading-[1.05] tracking-[-0.02em] text-white">Q3 board update</p>
                    <div className="mt-3 flex flex-1 items-end gap-1.5">
                        {BARS.map((h, i) => (
                            <span
                                key={i}
                                className={cn("flex-1 rounded-t-[3px]", i === BARS.length - 1 ? "bg-[#a381ff]" : "bg-white/20")}
                                style={{ height: `${h}%` }}
                            />
                        ))}
                    </div>
                </div>
                <div
                    className={cn("absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.16),rgba(255,255,255,0.04)_60%)] transition-opacity", ease)}
                    style={{ ...dur, opacity: shared ? 0 : 1 }}
                />
                <div
                    className={cn("absolute inset-0 grid place-items-center transition-[opacity,transform]", ease)}
                    style={{ ...dur, opacity: shared ? 0 : 1, transform: shared ? "scale(0.96)" : "none" }}
                >
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#141414]/75 px-3 py-1.5 text-[14px] font-semibold text-[#e5e7e6]">
                        <Lock className="size-3.5" />
                        Private
                    </span>
                </div>
            </div>

            <div className="mt-4 flex items-center gap-3">
                <div
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-[rgba(163,129,255,0.3)] bg-[rgba(163,129,255,0.12)] font-mono text-[11px] font-semibold text-[#c9b6ff]"
                >
                    PDF
                </div>
                <div className="min-w-0">
                    <p className="truncate font-mono text-[15px] text-[#e5e7e6]">q3-board-deck.pdf</p>
                    <p className="text-[14px] text-[#bbbbbb]">18.4 MB · uploaded by you</p>
                </div>
            </div>

            <div className="my-4 h-px bg-white/10" />

            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="text-[15px] font-semibold text-[#e5e7e6]">{shared ? "Anyone with the link" : "Only you"}</p>
                    <p className="text-[14px] text-[#bbbbbb]">{shared ? "Can view and download" : "Private, nothing to revoke"}</p>
                </div>
                <button
                    type="button"
                    role="switch"
                    aria-checked={shared}
                    aria-label="Share with anyone who has the link"
                    onClick={() => {
                        setUserDriven(true);
                        setShared((v) => !v);
                    }}
                    className={cn(
                        // after: pads the 52x30 track to a 68x46 hit area
                        "relative h-[30px] w-[52px] shrink-0 rounded-full border transition-[background-color,border-color,scale] duration-200 ease-[var(--ease-out)] after:absolute after:-inset-2 active:scale-[0.97]",
                        FOCUS,
                        shared ? "border-[#a381ff] bg-[#a381ff]" : "border-white/25 bg-[#2c2c2c]",
                    )}
                >
                    <span
                        aria-hidden="true"
                        className={cn(
                            "absolute left-[3px] top-[3px] size-[22px] rounded-full transition-[translate,background-color] duration-300 ease-[var(--ease-out)]",
                            shared ? "translate-x-[22px] bg-[#141414]" : "translate-x-0 bg-[#e5e7e6]",
                        )}
                    />
                </button>
            </div>

            <div className="relative mt-4 h-[46px]">
                <div
                    aria-hidden={shared}
                    className="absolute inset-0 flex items-center rounded-[12px] border border-dashed border-white/20 px-3.5 text-[14px] text-[#bbbbbb]"
                >
                    No link. Only you can open this file.
                </div>
                <div
                    aria-hidden={!shared}
                    className={cn(
                        "absolute inset-0 flex items-center justify-between gap-3 rounded-[12px] border border-white/10 bg-[#262626] px-3.5 transition-[clip-path]",
                        ease,
                    )}
                    style={{ ...dur, clipPath: shared ? "inset(0 0 0 0 round 12px)" : "inset(0 100% 0 0 round 12px)" }}
                >
                    <span className="truncate font-mono text-[14px] text-[#e5e7e6]">silo.app/s/k7Qm2xR9</span>
                    <span className="shrink-0 rounded-full bg-[rgba(163,129,255,0.12)] px-2.5 py-1 text-[14px] font-semibold text-[#c9b6ff]">
                        Copy link
                    </span>
                </div>
            </div>

            <p className="mt-4 text-[14px] text-[#bbbbbb]">
                {userDriven ? "Your turn. Flip it back and the link stops working." : "Flip the switch: the link opens, and closes again."}
            </p>
        </div>
    );
}

function Nav() {
    const [isOpen, setIsOpen] = useState(false);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const firstLinkRef = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
        if (!isOpen) return;
        document.body.style.overflow = "hidden";
        firstLinkRef.current?.focus();
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return;
            setIsOpen(false);
            toggleRef.current?.focus();
        };
        document.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            document.removeEventListener("keydown", onKey);
        };
    }, [isOpen]);

    const close = () => setIsOpen(false);

    return (
        <>
            <div className={cn(CONTAINER, "relative z-50 pt-4 sm:pt-5")}>
                <nav
                    aria-label="Main"
                    className="glass-strong animate-fade-down flex h-[60px] items-center justify-between rounded-full pl-4 pr-2 sm:pl-5"
                >
                    <Link href="/" aria-label="Silo home" className={cn("flex h-11 items-center gap-2.5 rounded-full px-1", FOCUS)}>
                        <Logo className="h-[28px] w-[28px]" />
                        <span className="font-freckle text-[24px] leading-none tracking-wide text-white">Silo</span>
                    </Link>

                    <ul className="hidden items-center gap-1 lg:flex">
                        {NAV_LINKS.map((item) => (
                            <li key={item.label}>
                                <a
                                    href={item.href}
                                    className={cn(
                                        "group relative inline-flex h-11 items-center rounded-full px-3.5 text-[15px] text-[#e5e7e6] transition-colors duration-200 hover:text-white",
                                        FOCUS,
                                    )}
                                >
                                    {item.label}
                                    <span
                                        aria-hidden="true"
                                        className="absolute inset-x-3.5 bottom-[9px] h-px origin-left scale-x-0 bg-[#a381ff] transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="hidden items-center gap-1.5 lg:flex">
                        <Link
                            href="/login"
                            className={cn(
                                "inline-flex h-11 items-center rounded-full px-5 font-(family-name:--font-button) text-[15px] font-semibold text-[#e5e7e6] transition-[background-color,color,scale] duration-200 hover:bg-white/[0.08] hover:text-white active:scale-[0.97]",
                                FOCUS,
                            )}
                        >
                            Log in
                        </Link>
                        <Link href="/signup" className={cn("btn-primary-harvest inline-flex h-11 items-center px-5 text-[15px]", FOCUS)}>
                            Get started
                        </Link>
                    </div>

                    <button
                        ref={toggleRef}
                        type="button"
                        onClick={() => setIsOpen((v) => !v)}
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        className={cn(
                            "grid size-11 place-items-center rounded-full text-[#e5e7e6] transition-[background-color,scale] duration-200 hover:bg-white/[0.08] active:scale-[0.97] lg:hidden",
                            FOCUS,
                        )}
                    >
                        <span className="relative size-5" aria-hidden="true">
                            <Menu
                                className={cn(
                                    "absolute inset-0 size-5 transition-[opacity,rotate,scale] duration-200 ease-[var(--ease-out)]",
                                    isOpen ? "rotate-90 scale-75 opacity-0" : "opacity-100",
                                )}
                            />
                            <X
                                className={cn(
                                    "absolute inset-0 size-5 transition-[opacity,rotate,scale] duration-200 ease-[var(--ease-out)]",
                                    isOpen ? "opacity-100" : "-rotate-90 scale-75 opacity-0",
                                )}
                            />
                        </span>
                    </button>
                </nav>
            </div>

            {/* Closed = visibility hidden: out of the tab order and the a11y tree. */}
            <div
                id="mobile-menu"
                // Visibility only transitions on close, so the first link is focusable the moment it opens.
                className={cn("fixed inset-0 z-40 lg:hidden", isOpen ? "visible" : "invisible transition-[visibility] duration-200")}
            >
                <div
                    onClick={close}
                    className={cn("absolute inset-0 bg-black/70 transition-opacity duration-200", isOpen ? "opacity-100" : "opacity-0")}
                />
                <div
                    onBlur={(e) => {
                        const next = e.relatedTarget as Node | null;
                        if (next && !e.currentTarget.contains(next) && next !== toggleRef.current) close();
                    }}
                    className={cn(
                        "glass-strong absolute left-5 right-5 top-[84px] origin-top rounded-[16px] p-3 transition-[opacity,translate,scale] ease-[var(--ease-out)] sm:left-8 sm:right-8 sm:top-[88px] motion-reduce:transition-none",
                        isOpen ? "opacity-100 duration-300" : "-translate-y-2 scale-[0.98] opacity-0 duration-200",
                    )}
                >
                    <ul className="flex flex-col">
                        {NAV_LINKS.map((item, i) => (
                            <li key={item.label}>
                                <a
                                    ref={i === 0 ? firstLinkRef : undefined}
                                    href={item.href}
                                    onClick={close}
                                    className={cn(
                                        "flex min-h-12 items-center rounded-[12px] px-4 text-[18px] font-semibold text-[#e5e7e6] transition-colors duration-200 hover:bg-white/[0.06] active:bg-white/[0.08]",
                                        FOCUS,
                                    )}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="mx-4 my-3 h-px bg-white/10" />

                    <div className="flex flex-col gap-2 p-1">
                        <Link
                            href="/signup"
                            className={cn("btn-primary-harvest flex h-12 w-full items-center justify-center text-[16px]", FOCUS)}
                        >
                            Get started
                        </Link>
                        <Link
                            href="/login"
                            className={cn(
                                "flex h-12 w-full items-center justify-center rounded-full border border-white/25 font-(family-name:--font-button) text-[16px] font-semibold text-[#e5e7e6] transition-[background-color,border-color,scale] duration-200 hover:border-white/50 hover:bg-white/[0.06] active:scale-[0.97]",
                                FOCUS,
                            )}
                        >
                            Log in
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}

export default function LandingHero({ className }: { className?: string }) {
    // Layout: the photo bleeds to every viewport edge. The headline sits
    // centered in the sky; the share card rises from the hill at bottom center and overhangs
    // the frame edge, so the first screen reads headline > card, and the card pulls you down.
    return (
        <section className={cn("relative w-full bg-[#1e1e1e] pb-[200px] sm:pb-[220px]", className)}>
            <div className="relative flex min-h-[100dvh] flex-col">
                {/* Full-bleed photo (Stability: hero images bleed to the viewport edge, never rounded).
                    Only the media is clipped, so the card can overhang into the next section. */}
                <div className="absolute inset-0 overflow-hidden">
                    <HeroMedia />
                </div>
                <Nav />

                <div className="relative z-10 flex flex-1 flex-col items-center px-5 pb-10 pt-14 text-center sm:pt-20 lg:pt-24">
                    <Animate delay={0} direction="up">
                        <p className="mb-5 text-[15px] text-[#c9b6ff]">_ Private file sharing</p>
                    </Animate>

                    <Animate delay={40} direction="rise">
                        <h1 className="mx-auto max-w-[920px] font-sans text-[44px] font-bold leading-[0.98] tracking-[-0.03em] text-white text-balance sm:text-[60px] lg:text-[76px] xl:text-[88px]">
                            Keep what&apos;s yours, share what you choose
                        </h1>
                    </Animate>

                    <Animate delay={120} direction="up">
                        <p className="mx-auto mt-6 max-w-[520px] text-[17px] leading-[1.45] text-[#e5e7e6] sm:text-[19px]">
                            Every file starts private. Share one by link or with one person, and switch it off whenever you like.
                        </p>
                    </Animate>

                    <Animate delay={200} direction="up">
                        <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
                            <Link
                                href="/signup"
                                className={cn("btn-primary-harvest inline-flex h-[52px] items-center justify-center px-7 text-[16px]", FOCUS)}
                            >
                                Get started for free
                            </Link>
                            <a
                                href="#how-it-works"
                                className={cn(
                                    "inline-flex h-[52px] items-center justify-center rounded-full border-[1.5px] border-white/45 px-7 font-(family-name:--font-button) text-[16px] font-semibold text-white transition-[background-color,border-color,scale] duration-200 hover:border-white hover:bg-white/10 active:scale-[0.97]",
                                    FOCUS,
                                )}
                            >
                                See how it works
                            </a>
                        </div>
                    </Animate>

                    <Animate delay={260} direction="up">
                        <p className="mt-5 flex items-center justify-center gap-2 text-[14px] text-[#e5e7e6]">
                            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#a381ff]" />
                            5 GB free, no credit card
                        </p>
                    </Animate>
                </div>

                {/* The card sits on the hill and overhangs the frame's bottom edge by ~180px. */}
                <div className="relative z-10 -mb-[180px] flex justify-center px-3 sm:-mb-[200px] sm:px-5">
                    <ShareCard />
                </div>
            </div>
        </section>
    );
}
