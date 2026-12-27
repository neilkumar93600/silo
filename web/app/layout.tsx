import type { Metadata } from "next"
import { Archivo, Figtree, Freckle_Face, JetBrains_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const freckleFace = Freckle_Face({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-freckle-face",
})

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-archivo",
})

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-figtree",
})

// Display serif for the one hero-grade headline per page (DESIGN.md)
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://silo.app"),
  title: {
    default: "Private File Sharing App That Stays Private | Silo",
    template: "%s | Silo",
  },
  description:
    "Silo keeps your files private by default. Share one by link or with one person, and revoke it any time. 5 GB free.",
  applicationName: "Silo",
  keywords: [
    "private file sharing",
    "secure file transfer",
    "revocable link sharing",
    "Silo cloud",
  ],
  authors: [{ name: "Silo" }],
  creator: "Silo",
  publisher: "Silo",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon-precomposed.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "icon",
        url: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "icon",
        url: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    type: "website",
    siteName: "Silo",
    title: "Silo: keep what's yours, share what you choose",
    description:
      "Upload your files, keep them private by default, and share exactly the way you want: a public link or a direct grant to one person. Simple, fast, yours.",
    url: "https://silo.app",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Silo, a private file sharing app",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Silo: keep what's yours, share what you choose",
    description:
      "Upload your files, keep them private by default, and share exactly the way you want: a public link or a direct grant to one person.",
    images: ["/twitter-image.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        archivo.variable,
        figtree.variable,
        jetbrainsMono.variable,
        freckleFace.variable,
        "font-sans"
      )}
    >
      <body className="bg-cream-canvas text-ink-black font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[12px] focus:bg-ink-black focus:px-4 focus:py-3 focus:text-[14px] focus:text-cream-canvas"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}

