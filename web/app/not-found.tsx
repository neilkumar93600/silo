import type { Metadata } from "next"
import Link from "next/link"
import { Lock } from "lucide-react"
import { Logo } from "@/components/shared/logo"
import { PillButton } from "@/components/marketing/pill-button"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="relative isolate min-h-[100dvh] overflow-hidden bg-background text-foreground outline-none">
      <div aria-hidden="true" className="ambient pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto flex min-h-[100dvh] max-w-[1200px] flex-col px-5 py-6 sm:px-8">
        <Link
          href="/"
          aria-label="Silo home"
          className="inline-flex min-h-11 w-fit items-center rounded-full text-white outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#a381ff]"
        >
          <Logo className="h-5 w-auto" />
        </Link>

        <div className="grid flex-1 content-center items-center gap-12 py-12 md:grid-cols-12 md:gap-10 md:py-16">
          <div className="md:col-span-7">
            <p className="badge-harvest inline-flex px-3 py-1 font-mono text-[12px]">Error 404</p>
            <h1 className="mt-5 font-sans text-[44px] font-bold leading-[1] tracking-[-0.03em] text-white sm:text-[64px] lg:text-[72px] lg:leading-[0.98]">
              This page is private, or it was never here.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.55] text-[#bbbbbb]">
              If someone sent you a Silo link, it may have been revoked. Ask them to share it again.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <PillButton href="/" className="min-h-12 px-6">
                Back to home
              </PillButton>
              <PillButton href="/login" variant="outline" className="min-h-12 px-6">
                Sign in
              </PillButton>
            </div>
          </div>

          {/* The revoked share: the file stays behind frost, the link is dead. */}
          <div aria-hidden="true" className="md:col-span-5">
            <div className="glass mx-auto w-full max-w-[420px] rounded-[16px] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="truncate font-mono text-[13px] text-[#e5e7e6]">shared-link</span>
                <span className="shrink-0 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[12px] font-semibold text-[#e5e7e6]">
                  Revoked
                </span>
              </div>

              <div className="relative mt-5 overflow-hidden rounded-[12px] border border-white/10 bg-[#2c2c2c]">
                <div className="space-y-3 p-5 blur-[6px]">
                  <div className="h-3 w-2/3 rounded-full bg-[#5a5a5a]" />
                  <div className="h-2 w-full rounded-full bg-[#4a4a4a]" />
                  <div className="h-2 w-5/6 rounded-full bg-[#4a4a4a]" />
                  <div className="h-2 w-3/4 rounded-full bg-[#4a4a4a]" />
                  <div className="h-16 w-full rounded-[8px] bg-[#a381ff]/25" />
                </div>
                <div className="absolute inset-0 grid place-items-center">
                  <span className="grid size-11 place-items-center rounded-full border border-white/15 bg-[#1e1e1e]/80 text-[#e5e7e6]">
                    <Lock className="size-4" strokeWidth={1.75} />
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2.5 font-mono text-[13px] text-[#9a9a9a]">
                <span className="truncate line-through decoration-[#9a9a9a]/70">silo.app/s/k7f2q9</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
