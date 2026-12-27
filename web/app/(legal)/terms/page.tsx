import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms for using Silo to store and share files.",
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  return (
    <>
      <h1>Terms of Service</h1>
      <p>Last updated: January 1, 2026</p>

      <h2>1. Agreement to terms</h2>
      <p>
        By creating an account or using Silo (&quot;the Service&quot;), you agree to be bound by
        these Terms of Service. If you do not agree, do not use the Service.
      </p>

      <h2>2. Your account</h2>
      <p>
        You are responsible for maintaining the confidentiality of your account credentials and
        for all activity that occurs under your account. Notify us immediately of any unauthorized
        use.
      </p>

      <h2>3. Acceptable use</h2>
      <p>
        You may not upload content that is illegal, infringes on the rights of others, or violates
        our{" "}
        <a href="/acceptable-use" className="text-link-blue hover:underline">
          Acceptable Use Policy
        </a>
        . We reserve the right to remove content and suspend accounts that violate these terms.
      </p>

      <h2>4. Public sharing</h2>
      <p>
        Files you mark as public are accessible to anyone with the share link. You are solely
        responsible for content you choose to share publicly.
      </p>

      <h2>5. Storage and availability</h2>
      <p>
        We aim for high availability but do not guarantee the Service will be uninterrupted or
        error-free. Keep independent backups of anything irreplaceable.
      </p>

      <h2>6. Termination</h2>
      <p>
        You may delete your account at any time. We may suspend or terminate accounts that violate
        these terms.
      </p>

      <h2>7. Changes</h2>
      <p>We may update these terms from time to time. Continued use of the Service constitutes acceptance of the updated terms.</p>

      <h2>8. Contact</h2>
      <p>Questions about these terms can be directed to legal@silo.example.</p>
    </>
  )
}
