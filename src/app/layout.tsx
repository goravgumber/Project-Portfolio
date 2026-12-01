import type { Metadata, Viewport } from "next"
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/sections/footer"
import { personalInfo } from "@/data/info"

const inter = Inter({
  variable: "--font-sans-body",
  subsets: ["latin"],
  display: "swap",
})

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-code",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
})

const siteUrl = "https://project-portfolio-gorav.vercel.app"

export const viewport: Viewport = {
  themeColor: "#F8F7F4",
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gorav Gumber — Full-Stack Developer, Backend Engineering & AI Systems",
    template: "%s | Gorav Gumber",
  },
  description:
    "Portfolio of Gorav Gumber, a Computer Science Engineering student and software developer building reliable backend systems, full-stack applications, and practical AI-powered products.",
  keywords: [
    "Gorav Gumber",
    "Full-Stack Developer",
    "Backend Engineering",
    "AI Systems",
    "Node.js",
    "Fastify",
    "FastAPI",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: "Gorav Gumber", url: siteUrl }],
  creator: "Gorav Gumber",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Gorav Gumber",
    title: "Gorav Gumber — Full-Stack Developer, Backend Engineering & AI Systems",
    description:
      "Computer Science Engineering student and software developer focused on reliable backend systems, full-stack applications, and practical AI-powered products.",
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "Gorav Gumber — Full-Stack Developer | Backend Engineering | AI Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gorav Gumber — Full-Stack Developer, Backend Engineering & AI Systems",
    description:
      "Building reliable backend systems, full-stack applications, and practical AI-powered products.",
    images: ["/og.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.svg", sizes: "16x16", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.svg",
  },
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  url: siteUrl,
  email: `mailto:${personalInfo.email}`,
  jobTitle: "Full-Stack Developer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Government Engineering College, Ajmer",
  },
  sameAs: [
    personalInfo.github,
    personalInfo.linkedin,
    personalInfo.leetcode,
    personalInfo.gfg,
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
