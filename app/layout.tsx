"use client";

import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <title>Stable Stream — resilient live connections</title>
        <meta
          name="description"
          content="Practices and patterns that stop live data previews from failing when the connection to the stream is lost."
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
