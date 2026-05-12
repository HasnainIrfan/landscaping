"use client";

import { Calculator } from "@/components/calculator";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function Page() {
  return (
    <div
      className={cn(
        "relative isolate flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 py-12 sm:px-6 lg:py-16",
        "bg-gradient-to-br from-violet-700 via-fuchsia-600 to-amber-400",
        "dark:from-violet-950 dark:via-fuchsia-950 dark:to-amber-950"
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.18),transparent_50%)]"
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute -left-32 top-1/4 size-72 rounded-full bg-white/20 blur-3xl dark:bg-fuchsia-500/20"
        aria-hidden
        animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -right-24 bottom-1/4 size-80 rounded-full bg-amber-300/30 blur-3xl dark:bg-amber-500/15"
        aria-hidden
        animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/90">
            Next.js · Tailwind · shadcn · Motion
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-white drop-shadow-sm sm:text-4xl">
            Simple calculator
          </h1>
          <p className="text-pretty text-sm leading-relaxed text-white/85 sm:text-base">
            Add, subtract, multiply, and divide with a glassmorphism keypad
            built from shadcn buttons and Framer Motion transitions.
          </p>
        </motion.div>

        <Calculator />
      </div>
    </div>
  );
}
