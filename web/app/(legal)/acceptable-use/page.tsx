import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Acceptable use policy",
  description: "What you can and cannot store or share on Silo, and what happens to accounts that break the rules.",
  alternates: { canonical: "/acceptable-use" },
}

export default function AcceptableUsePage() {
  return (
    <>
      <h1>Acceptable Use Policy</h1>
      <p>Last updated: January 1, 2026</p>

      <p>You may not use Silo to store, distribute, or share content that:</p>
      <ul className="list-disc pl-5">
        <li>Is illegal, or infringes on someone else&apos;s intellectual property rights</li>
        <li>Contains malware, viruses, or other malicious code</li>
        <li>Harasses, threatens, or exploits another person</li>
        <li>Violates the privacy of others, including sharing someone else&apos;s personal data without consent</li>
      </ul>

      <h2>Enforcement</h2>
      <p>
        We may remove content and suspend or terminate accounts that violate this policy, with or
        without notice.
      </p>

      <h2>Public sharing</h2>
      <p>
        Marking a file public makes it accessible to anyone with the link. This policy applies
        equally to publicly shared content.
      </p>
    </>
  )
}
