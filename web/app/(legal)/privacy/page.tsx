import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Silo collects, why, and how long it keeps it.",
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>Last updated: January 1, 2026</p>

      <h2>1. What we collect</h2>
      <p>
        Account information (name, email, hashed password), the files you upload and their
        metadata (name, size, type, visibility), and standard request logs (IP address, timestamps)
        needed to operate and secure the Service.
      </p>

      <h2>2. How we use it</h2>
      <p>
        To authenticate you, store and serve your files, enforce access control between private and
        public content, and maintain the security and reliability of the Service. We do not sell
        your data.
      </p>

      <h2>3. Storage and security</h2>
      <p>
        Files are stored in access-controlled cloud storage. Passwords are hashed, never stored in
        plaintext. Private files are only accessible to their owner; public files are accessible via
        an unguessable link.
      </p>

      <h2>4. Sharing with third parties</h2>
      <p>
        We use infrastructure providers (database and object storage hosting) to operate the
        Service. We do not share your files or account data with third parties for marketing
        purposes.
      </p>

      <h2>5. Your rights</h2>
      <p>
        You can delete any file or your entire account at any time from your dashboard. Deleting an
        account removes your files and account data from our systems.
      </p>

      <h2>6. Contact</h2>
      <p>Questions about this policy can be directed to privacy@silo.example.</p>
    </>
  )
}
