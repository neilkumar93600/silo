import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "The cookies Silo sets, what each one does, and how long it stays in your browser.",
  alternates: { canonical: "/cookies" },
}

export default function CookiesPage() {
  return (
    <>
      <h1>Cookie Policy</h1>
      <p>Last updated: January 1, 2026</p>

      <h2>What we use cookies for</h2>
      <p>
        Silo uses a single essential cookie to keep you signed in: a session token set when you log
        in, which the Service reads on every request to confirm who you are. It is not used for
        advertising or cross-site tracking.
      </p>

      <h2>Third-party cookies</h2>
      <p>We do not use third-party analytics or advertising cookies.</p>

      <h2>Managing cookies</h2>
      <p>
        Because the session cookie is required to keep you signed in, blocking it will prevent you
        from using the dashboard. You can clear it at any time by signing out.
      </p>
    </>
  )
}
