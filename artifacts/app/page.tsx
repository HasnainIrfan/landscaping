"use client";

import { motion } from "framer-motion";

import { Calculator } from "@/components/calculator";

export default function Page() {
  return (
    <div className="relative min-h-dvh overflow-hidden px-4 py-10 sm:px-6 sm:py-14">
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-violet-200 via-fuchsia-100 to-amber-100 dark:from-zinc-950 dark:via-violet-950 dark:to-fuchsia-950"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed -left-32 top-1/4 -z-10 size-[28rem] rounded-full bg-gradient-to-tr from-violet-400/40 to-transparent blur-3xl dark:from-violet-500/30"
        animate={{ scale: [1, 1.08, 1], rotate: [0, 6, 0] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed -right-24 bottom-0 -z-10 size-[22rem] rounded-full bg-gradient-to-bl from-fuchsia-400/35 to-transparent blur-3xl dark:from-fuchsia-500/25"
        animate={{ scale: [1, 1.12, 1], rotate: [0, -8, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-5rem)] max-w-5xl flex-col items-stretch justify-center gap-10 md:flex-row md:items-center md:justify-between md:gap-12">
        <motion.header
          className="max-w-xl space-y-4 text-center md:text-left"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.05, duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-700/90 dark:text-violet-300/90">
            Next.js · Tailwind · shadcn · Motion
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Numbers in{" "}
            <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-amber-600 bg-clip-text text-transparent dark:from-violet-300 dark:via-fuchsia-300 dark:to-amber-200">
              smooth motion
            </span>
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            A responsive calculator with tactile keys, animated readout, and a
            glassmorphism shell—built with real arithmetic you can trust for
            everyday totals.
          </p>
        </motion.header>
        <div className="flex w-full justify-center md:justify-end">
          <Calculator />
        </div>
      </div>
    </div>
  );
}
