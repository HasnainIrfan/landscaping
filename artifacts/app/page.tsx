"use client";

import { motion } from "framer-motion";

import { GlowCalculator } from "@/components/calculator";

export default function Page() {
  return (
    <main className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-zinc-950 px-5 py-12 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.35),transparent_58%)] blur-3xl" />
      <motion.div
        aria-hidden
        className="absolute -left-[12%] top-[-8%] h-72 w-72 rounded-[40%] bg-gradient-to-tr from-purple-600/80 via-transparent to-transparent blur-[90px]"
        animate={{ rotate: [-6, 6, -8, 6], opacity: [0.35, 0.55, 0.42, 0.55] }}
        transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -right-[10%] bottom-[-6%] h-96 w-96 rounded-[40%] bg-gradient-to-bl from-teal-500/65 via-transparent to-transparent blur-[110px]"
        animate={{ scale: [0.94, 1.04, 0.97, 1.02], opacity: [0.45, 0.72, 0.55, 0.65] }}
        transition={{ repeat: Infinity, duration: 18, ease: "easeInOut", delay: 1 }}
      />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08),transparent_42%)]" />

      <div className="relative z-10 w-full max-w-5xl text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 28 }}
          className="flex flex-col items-center gap-9 md:flex-row md:justify-between md:gap-12"
        >
          <section className="max-w-xl space-y-4 text-white">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/80">
              Modern · Responsive · Accessible
            </p>
            <h1 className="text-balance bg-gradient-to-r from-white via-teal-100 to-purple-100 bg-clip-text text-4xl font-semibold leading-tight text-transparent sm:text-5xl">
              A glassy calculator tuned for thumb-friendly taps
            </h1>
            <p className="text-pretty text-base text-teal-100/80 md:text-lg">
              Run tips, budgeting, splits, quick homework checks, or simple
              storefront math—all with clear feedback when something cannot be
              divided by zero.
            </p>
          </section>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 30, delay: 0.1 }}
          >
            <GlowCalculator />
          </motion.div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-8 bottom-6 text-[0.72rem] text-teal-200/60 md:text-xs">
        <p className="text-balance md:text-center">
          Clear wipes everything · Delete trims the newest digit · Tap ± to flip
          the sign · Decimal adds a fractional step when you need it
        </p>
      </div>
    </main>
  );
}
