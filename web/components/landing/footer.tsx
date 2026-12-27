import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/shared/logo";

const columns = [
    {
        title: "Product",
        links: [
            { label: "Features", href: "#features" },
            { label: "Meet Silvi", href: "#silvi" },
            { label: "How it works", href: "#how-it-works" },
            { label: "FAQ", href: "#faq" },
        ],
    },
    {
        title: "Account",
        links: [
            { label: "Sign in", href: "/login" },
            { label: "Create account", href: "/signup" },
        ],
    },
    {
        title: "Legal",
        links: [
            { label: "Terms of Service", href: "/terms" },
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Acceptable Use", href: "/acceptable-use" },
            { label: "Cookie Policy", href: "/cookies" },
        ],
    },
];

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a381ff]";

// ponytail: server component. The old newsletter form had no backend and faked
// a "subscribed" message, so it is gone; back to top is a plain #main anchor.
export default function LandingFooter({ className }: { className?: string }) {
    return (
        <footer
            id="main-footer"
            className={"relative w-full bg-[#1e1e1e] text-[#bbbbbb] " + (className || "")}
        >
            <div
                aria-hidden="true"
                className="h-px w-full bg-[linear-gradient(90deg,transparent,#a381ff_18%,#a381ff_82%,transparent)]"
            />

            <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-16 md:px-12 md:pt-20">
                <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
                    <div className="col-span-2 flex flex-col items-start gap-6 md:col-span-1">
                        <div className="flex items-center gap-2 text-white">
                            <Logo className="h-7 w-auto shrink-0" />
                            <span className="font-freckle text-[28px] leading-none tracking-wide">Silo</span>
                        </div>
                        <p className="max-w-[34ch] text-[15px] leading-[1.6]">
                            Private file storage with share links you can switch off.
                        </p>
                        <Link
                            href="/signup"
                            className={"btn-primary-harvest inline-flex min-h-11 items-center px-6 text-[15px] " + focusRing}
                        >
                            Create a free account
                        </Link>
                    </div>

                    {columns.map((col) => (
                        <div key={col.title}>
                            <h2
                                className="text-[12px] font-semibold uppercase leading-none tracking-[1px] text-[#e5e7e6] after:mt-2 after:block after:h-[2px] after:w-2 after:bg-[#a381ff]"
                            >
                                {col.title}
                            </h2>
                            <ul className="mt-4 flex flex-col gap-0.5">
                                {col.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className={"inline-flex min-h-8 items-center rounded-sm text-[14px] transition-colors duration-200 hover:text-[#a381ff] " + focusRing}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-14 flex items-center justify-between gap-6 border-t border-[#383838] pt-6">
                    <p className="text-[12px] text-[#9a9a9a]">
                        &copy; {new Date().getFullYear()} Silo. All rights reserved.
                    </p>
                    <a
                        href="#main"
                        aria-label="Back to top"
                        className={"flex size-11 items-center justify-center rounded-full border border-white/15 text-[#e5e7e6] transition-[color,border-color,transform] duration-200 hover:border-[#a381ff] hover:text-[#a381ff] active:scale-[0.97] " + focusRing}
                    >
                        <ArrowUp className="size-4" strokeWidth={2.25} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
