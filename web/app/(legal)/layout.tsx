import { PublicHeader } from "@/components/marketing/public-header"
import LandingFooter from "@/components/landing/footer"

// Long-form reading on dark: #e5e7e6 body (12:1 on the panel), #ffffff headings,
// #a381ff underlined links (5.1:1), measure capped at 70ch of the 17px body.
const prose = [
  "text-[16px] leading-[1.65] text-[#e5e7e6] sm:text-[17px]",
  "[&>*+*]:mt-4",
  "[&_h1]:font-sans [&_h1]:text-[40px] [&_h1]:font-bold [&_h1]:leading-[1.02] [&_h1]:tracking-[-0.03em] [&_h1]:text-white sm:[&_h1]:text-[52px]",
  "[&>h1+p]:mt-4 [&>h1+p]:border-b [&>h1+p]:border-white/10 [&>h1+p]:pb-8 [&>h1+p]:font-mono [&>h1+p]:text-[13px] [&>h1+p]:text-[#9a9a9a]",
  "[&>h2]:mt-12 [&_h2]:text-[21px] [&_h2]:font-bold [&_h2]:leading-[1.25] [&_h2]:tracking-[-0.02em] [&_h2]:text-white sm:[&_h2]:text-[23px] [&>h2+*]:mt-3",
  "[&_ul]:list-disc [&_ul]:pl-5 [&_li+li]:mt-2 [&_li::marker]:text-[#a381ff]",
  "[&_a]:rounded-sm [&_a]:text-[#a381ff] [&_a]:underline [&_a]:decoration-[#a381ff]/60 [&_a]:underline-offset-4 [&_a]:transition-colors [&_a:hover]:text-[#c9b6ff] [&_a:hover]:decoration-[#c9b6ff] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-[#a381ff]",
].join(" ")

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate min-h-[100dvh] bg-background font-sans text-foreground">
      <div aria-hidden="true" className="ambient pointer-events-none fixed inset-0 -z-10" />
      <PublicHeader />
      <main id="main" tabIndex={-1} className="px-4 py-10 outline-none sm:px-6 sm:py-16">
        <article className={`glass mx-auto max-w-[calc(70ch+6rem)] rounded-[16px] px-5 py-8 sm:p-12 ${prose}`}>
          {children}
        </article>
      </main>
      <LandingFooter />
    </div>
  )
}
