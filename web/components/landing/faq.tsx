"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

// Every answer is checked against the API (silo/api/src): 12 char random
// share slug that survives a visibility toggle, email shares need a Silo
// account, Silvi's confirm list in assistant-tools.ts, 5 GB quota, 2 GB per file,
// no trash purge job, no billing.
const faqs = [
    {
        question: "Who can see a file after I upload it?",
        answer: "Only you. A new file has no public link and no one on its access list, so nobody else can open it until you change one of those two things.",
    },
    {
        question: "How do share links work?",
        answer: "Turn on the public link and the file gets a random 12 character address. Anyone holding that address can view and download it. Switch the file back to private and the address stops working at once. Turn it on again later and the same address comes back.",
    },
    {
        question: "Can I share with one person instead of everyone?",
        answer: "Yes. Type their email in the share panel and the file shows up under Shared with me in their account. They need a Silo account on that email. Remove them from the list and their access ends.",
    },
    {
        question: "Can Silvi change things without asking me?",
        answer: "Small, reversible things, yes: searching, renaming, starring, creating folders and moving files. Before Silvi shares a file, makes one public or moves anything to Trash, it shows you a card describing the change and waits for your approval. It has no way to delete a file for good.",
    },
    {
        question: "What happens when I delete a file?",
        answer: "It moves to Trash, where you can restore it. Nothing in Trash expires on a timer. A file is only gone for good when you delete it from Trash or empty the Trash yourself.",
    },
    {
        question: "How much can I store?",
        answer: "5 GB per account, with single files up to 2 GB. Silo has no paid plans today, so there is no card to enter and nothing to upgrade.",
    },
];

export default function LandingFaq({ className }: { className?: string }) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section
            id="faq"
            aria-labelledby="faq-heading"
            className={"ambient relative w-full border-t border-[#383838] px-6 py-24 text-[#e5e7e6] md:px-12 md:py-32 " + (className || "")}
        >
            <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-5">
                    <p className="font-mono text-[13px] text-[#c9b6ff]">_ questions</p>
                    <h2
                        id="faq-heading"
                        className="text-[40px] font-bold leading-[1.02] tracking-[-0.03em] text-white md:text-[56px]"
                    >
                        What people ask before they upload
                    </h2>
                    <p className="max-w-[44ch] text-base leading-[1.6] text-[#bbbbbb]">
                        How sharing works, what Silvi may do on its own, and where deleted files go.
                    </p>
                    <p className="text-[15px] leading-[1.6] text-[#bbbbbb]">
                        Need the legal detail? Read the{" "}
                        <Link
                            href="/privacy"
                            className="rounded-sm text-[#e5e7e6] underline decoration-[#a381ff] decoration-1 underline-offset-4 transition-colors duration-200 hover:text-[#c9b6ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a381ff]"
                        >
                            privacy policy
                        </Link>
                        .
                    </p>
                </div>

                {/* One glass panel for the whole list keeps the blur layer count at one. */}
                <div className="glass divide-y divide-white/10 overflow-hidden rounded-2xl lg:col-span-7">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        const buttonId = "faq-q-" + index;
                        const panelId = "faq-a-" + index;
                        return (
                            <div key={faq.question}>
                                <h3>
                                    <button
                                        type="button"
                                        id={buttonId}
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                        className="group flex min-h-16 w-full items-center justify-between gap-6 px-5 py-5 text-left transition-colors duration-200 hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#a381ff] md:px-7"
                                    >
                                        <span className="text-[17px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#e5e7e6]">
                                            {faq.question}
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className={
                                                "flex size-8 shrink-0 items-center justify-center rounded-full border transition-[transform,border-color,color,background-color] duration-200 ease-[var(--ease-out)] " +
                                                (isOpen
                                                    ? "rotate-180 border-[#a381ff]/50 bg-[rgba(163,129,255,0.12)] text-[#c9b6ff]"
                                                    : "border-white/15 text-[#bbbbbb] group-hover:text-[#e5e7e6]")
                                            }
                                        >
                                            <ChevronDown className="size-4" strokeWidth={2} />
                                        </span>
                                    </button>
                                </h3>
                                {/* ponytail: grid-rows 0fr to 1fr, no measured height. inert hides closed answers from focus and screen readers. */}
                                <div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={buttonId}
                                    inert={!isOpen}
                                    className={
                                        "grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out)] " +
                                        (isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")
                                    }
                                >
                                    <div className="overflow-hidden">
                                        <p
                                            className={
                                                "max-w-[62ch] px-5 pb-6 text-base leading-[1.6] text-[#bbbbbb] transition-[opacity,transform] md:px-7 " +
                                                (isOpen
                                                    ? "translate-y-0 opacity-100 duration-300 ease-[var(--ease-out)]"
                                                    : "-translate-y-1 opacity-0 duration-150")
                                            }
                                        >
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
