"use client"

import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <title>Stream Recovery Studio</title>
        <meta
          name="description"
          content="A resilient React surface for live data: recover gracefully when streaming connections stall, drop, or need a clean retry."
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
