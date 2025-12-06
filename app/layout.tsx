import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "RAKUN Community - Learn to Code for Free",
  description:
    "A structured, beginner-friendly learning community with clear coding roadmaps, monthly exams, and real progress.",
  icons: {
    icon: [
      {
        url: "/RAKUN_LOGO.svg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/RAKUN_LOGO.svg",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "RAKUN_LOGO.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "RAKUN_LOGO.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
