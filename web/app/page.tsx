import type { Metadata } from "next"
import LandingHero from "@/components/landing/hero"
import LandingMetrics from "@/components/landing/metrics"
import LandingFeatures from "@/components/landing/feature"
import LandingSilvi from "@/components/landing/silvi"
import LandingHowItWorks from "@/components/landing/how"
import LandingHighlights from "@/components/landing/integration"
import LandingFaq from "@/components/landing/faq"
import LandingFooter from "@/components/landing/footer"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"

// Only verifiable fields: no price, rating, founding date, or address, since
// none of those are real yet. "Zero knowledge" and "encrypted" claims are left
// out on purpose (see the project's SEO findings). Every feature below is
// backed by silo/api.
const SOFTWARE_APPLICATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Silo",
  description:
    "Silo is a private file storage app. Files stay private by default. Share one by link or with one person, and revoke it any time.",
  url: SITE_URL,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web",
  featureList: [
    "Private by default: files are visible only to you until shared",
    "Share by link: make a file public to get an unguessable link, switch it back to private to turn the link off",
    "Share with one person by email, and remove them at any time",
    "Trash with restore: deleted files stay recoverable until you empty the trash",
    "Built for big files: uploads go straight from the browser to cloud storage",
    "Silvi: a plain language assistant that finds, moves and shares files, and asks before sharing a file or moving it to the trash",
  ],
}

export const metadata: Metadata = { alternates: { canonical: "/" } }

// features, how-it-works and faq set their own anchor ids; wrapping them too
// put each id in the DOM twice. silvi.tsx has no id, so it keeps a wrapper.
export default function LandingPage() {
  return (
    <div className="min-h-[100dvh] bg-background font-sans text-foreground">
      <main id="main" tabIndex={-1} className="outline-none">
        <LandingHero />
        <LandingMetrics />
        <LandingFeatures />
        <div id="silvi">
          <LandingSilvi />
        </div>
        <LandingHowItWorks />
        <LandingHighlights />
        <LandingFaq />
      </main>

      <LandingFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_APPLICATION_JSON_LD) }}
      />
    </div>
  )
}
