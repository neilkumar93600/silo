import Link from "next/link"
import { cn } from "@/lib/utils"

interface PillButtonProps {
  href: string
  variant?: "filled" | "outline"
  className?: string
  children: React.ReactNode
}

// Silo CTAs (DESIGN.md):
// - filled: .btn-primary-harvest, #a381ff pill, #141414 label (6.3:1), bone fill floods up on hover (14.8:1)
// - outline: hairline frosted pill, #e5e7e6 label, lighter glass fill on hover
export function PillButton({ href, variant = "filled", className, children }: PillButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 font-(family-name:--font-button) text-[15px] font-semibold leading-none outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#a381ff]",
        variant === "filled"
          ? "btn-primary-harvest"
          : "border border-white/15 bg-[rgba(30,30,30,0.55)] text-[#e5e7e6] backdrop-blur-[22px] transition-[background-color,border-color,transform] duration-200 ease-(--ease-out) hover:border-white/30 hover:bg-[rgba(70,70,70,0.75)] active:scale-[0.97]",
        className,
      )}
    >
      {children}
    </Link>
  )
}
