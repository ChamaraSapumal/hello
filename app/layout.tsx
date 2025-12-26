import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  title: {
    default: "Chamara Sapumal Aryarathne | Mechanical Engineer & Web Developer",
    template: "%s | Chamara Sapumal Aryarathne",
  },
  description:
    "Mechanical Engineering undergraduate from Sri Lanka specializing in SolidWorks, AutoCAD, FEA, and modern web development. Explore engineering, web, and freelance portfolios.",
  keywords: [
    "Chamara Sapumal Aryarathne",
    "Mechanical Engineer Sri Lanka",
    "Mechanical Design Engineer",
    "SolidWorks Freelancer",
    "AutoCAD Designer",
    "FEA Engineer",
    "Web Developer Sri Lanka",
    "React Developer Portfolio",
  ],
  authors: [{ name: "Chamara Sapumal Aryarathne" }],
  creator: "Chamara Sapumal Aryarathne",

  metadataBase: new URL("https://chamarasapumal.github.io"), // Replace with your actual domain

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Chamara Sapumal Aryarathne | Mechanical Engineer & Web Developer",
    description:
      "Professional gateway to my Mechanical Engineering, Web Development, and Freelancing work.",
    url: "https://chamarasapumal.github.io", // Replace with your actual domain
    siteName: "Chamara Sapumal Aryarathne",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg", // You'll need to create this image
        width: 1200,
        height: 630,
        alt: "Chamara Sapumal Aryarathne - Mechanical Engineer & Web Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Chamara Sapumal Aryarathne",
    description:
      "Mechanical Engineer | Web Developer | Freelancer from Sri Lanka",
    images: ["/og-image.jpg"], // Same image as Open Graph
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  verification: {
    google: "2vLDCCKw9vcCmuUjBGItab_pj53Rc5ompLj7_D3YnQk", // Add after setting up Google Search Console

  },


  other: {
    "geo.region": "Central Province, Sri Lanka", // Western Province, Sri Lanka
    "geo.placename": "Kandy",
    "geo.position": "7.2906;80.6337", // Approximate coordinates for Negombo
  },

  manifest: "/site.webmanifest",
}

export const viewport = {
  themeColor: "#f5f5f7",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Chamara Sapumal Aryarathne",
    jobTitle: "Mechanical Engineer & Web Developer",
    url: "https://chamarasapumal.github.io",
    sameAs: [
      // Add your social media profiles
      "https://linkedin.com/in/sapumal-aryarathne",
      "https://github.com/ChamaraSapumal",
      "https://twitter.com/yourprofile",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Negombo",
      addressRegion: "Western Province",
      addressCountry: "LK",
    },
    knowsAbout: [
      "Mechanical Engineering",
      "SolidWorks",
      "AutoCAD",
      "Finite Element Analysis",
      "Web Development",
      "React",
      "Next.js",
    ],
    alumniOf: {
      "@type": "Organization",
      name: "Uva Wellassa University of Sri Lanka",
    },
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
