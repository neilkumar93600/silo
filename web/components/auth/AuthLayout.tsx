"use client";

import Link from "next/link";
import { Logo, VaultIcon, ShieldCheckGlowIcon, SilviSparkle } from "@/components/icons";
import { GSAPShowcase } from "./GSAPShowcase";

interface AuthLayoutProps {
  children: React.ReactNode;
  showcase: React.ReactNode;
}

// Scrim stops are load-bearing for AA: text sits on alpha >= .72 at the top and
// bottom edges, and on .glass-strong panels over alpha >= .45 in the middle.
const SCRIM =
  "bg-[linear-gradient(to_bottom,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.45)_24%,rgba(0,0,0,0.45)_72%,rgba(0,0,0,0.85)_100%)]";

export function AuthLayout({ children, showcase }: AuthLayoutProps) {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="min-h-dvh bg-background text-foreground outline-none lg:grid lg:grid-cols-12"
    >
      {/* Left: cosmic artwork, full bleed, with the showcase frosted over it (desktop only) */}
      <div className="relative isolate hidden overflow-hidden p-6 lg:sticky lg:top-0 lg:col-span-7 lg:flex lg:h-dvh lg:flex-col lg:justify-between lg:self-start xl:p-8 2xl:p-10">
        <div className="pointer-events-none absolute inset-0 -z-10 select-none" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/auth-artwork.webp"
            alt=""
            width={1400}
            height={1875}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className={`absolute inset-0 ${SCRIM}`} />
          {/* Soft seam into the form column */}
          <div className="absolute inset-y-0 right-0 w-1/3 bg-linear-to-r from-transparent to-background/80" />
        </div>

        <div className="flex w-full items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Logo size={28} />
            <span className="font-freckle text-2xl tracking-wide text-paper-white">Silo</span>
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-xs text-foreground">
            <span className="size-1.5 rounded-full bg-laser-violet" aria-hidden="true" />
            Private by default
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center py-6">
          <GSAPShowcase>{showcase}</GSAPShowcase>
        </div>

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-sm text-silver-smoke">
          <li className="flex items-center gap-2">
            <VaultIcon size={16} className="text-[#c9b6ff]" />
            Revocable links
          </li>
          <li className="flex items-center gap-2">
            <ShieldCheckGlowIcon size={16} className="text-[#c9b6ff]" />
            Direct uploads
          </li>
          <li className="flex items-center gap-2">
            <SilviSparkle size={16} />
            Silvi, your file assistant
          </li>
        </ul>
      </div>

      {/* Right: frosted form card */}
      <div className="ambient relative flex min-h-dvh items-center justify-center px-5 py-10 sm:px-10 lg:col-span-5 lg:px-12">
        <div className="w-full max-w-[440px]">
          <div className="mb-8 flex justify-center lg:hidden">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <Logo size={32} />
              <span className="font-freckle text-3xl tracking-wide text-paper-white">Silo</span>
            </Link>
          </div>

          {/* Transform-only entrance: the form is readable on first paint */}
          <div className="glass-strong animate-rise-in rounded-2xl p-6 sm:p-8">{children}</div>
        </div>
      </div>
    </main>
  );
}
