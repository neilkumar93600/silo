import Link from "next/link"
import { Logo } from "@/components/shared/logo"
import { PillButton } from "./pill-button"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "FAQ", href: "/#faq" },
]

// #e5e7e6 on .glass-strong stays 5.9:1 even over pure white, so nav text never drops to #bbbbbb here.
const linkClass =
  "flex min-h-11 items-center rounded-full px-4 text-[14px] font-semibold text-[#e5e7e6] outline-offset-2 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#a381ff]"

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="glass-strong mx-auto flex h-14 max-w-[1200px] items-center justify-between rounded-full pr-1.5 pl-4 sm:pl-5">
        <Link
          href="/"
          className="group flex min-h-11 items-center gap-2 rounded-full pr-2 text-white outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#a381ff]"
        >
          <Logo className="h-5 w-auto shrink-0 transition-transform duration-300 ease-(--ease-out) pointer-fine:group-hover:-rotate-12" />
          <span className="font-freckle text-[21px] tracking-wide transition-colors duration-200 group-hover:text-[#c9b6ff]">Silo</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link href="/login" className={cn(linkClass, "hidden sm:flex")}>
            Sign in
          </Link>
          <PillButton href="/signup" className="px-5 text-[14px]">
            Get started
          </PillButton>
          {/* Phone menu: native disclosure, no JS state */}
          <details className="group relative lg:hidden">
            <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-[#e5e7e6] outline-offset-2 transition-colors duration-200 hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-[#a381ff] group-open:bg-white/12 [&::-webkit-details-marker]:hidden">
              <span className="sr-only">Menu</span>
              <span aria-hidden="true" className="flex flex-col gap-[5px]">
                <span className="block h-px w-4 bg-current transition-transform duration-200 ease-(--ease-out) group-open:translate-y-[3px] group-open:rotate-45" />
                <span className="block h-px w-4 bg-current transition-transform duration-200 ease-(--ease-out) group-open:-translate-y-[3px] group-open:-rotate-45" />
              </span>
            </summary>
            {/* Near-opaque, not glass: the header's backdrop-filter makes it a backdrop root,
                so a nested blur here could not see the page beneath. */}
            <nav
              aria-label="Menu"
              className="absolute top-[52px] right-0 w-60 origin-top-right animate-in rounded-[16px] border border-white/10 bg-[#1b1b1b]/[0.97] p-2 duration-200 ease-(--ease-out) fade-in-0 zoom-in-95"
            >
              <ul>
                {[...navLinks, { label: "Sign in", href: "/login" }].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="flex min-h-11 items-center rounded-[12px] px-3 text-[16px] text-[#e5e7e6] outline-offset-[-2px] transition-colors duration-150 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-[#a381ff]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
