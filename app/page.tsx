"use client";

import { motion } from "framer-motion";

import { Calculator } from "@/components/calculator";

export default function Page() {
  return (
    <div className="relative min-h-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,oklch(0.55_0.22_280)_0%,oklch(0.7_0.15_200)_45%,oklch(0.85_0.12_95)_100%)] opacity-90 dark:opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_20%_80%,rgba(255,255,255,0.35),transparent),radial-gradient(55%_45%_at_85%_15%,rgba(255,255,255,0.22),transparent)] dark:bg-[radial-gradient(70%_50%_at_20%_80%,rgba(255,255,255,0.06),transparent),radial-gradient(55%_45%_at_85%_15%,rgba(255,255,255,0.05),transparent)]" />
      <motion.main
        className="relative z-10 mx-auto flex min-h-full max-w-4xl flex-col items-center justify-center gap-6 px-4 py-16 sm:px-8 sm:py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="max-w-md space-y-2 text-center"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 30, delay: 0.05 }}
        >
          <h1 className="text-3xl font-semibold tracking-tight text-white drop-shadow-sm sm:text-4xl">
            Quick math, beautifully laid out
          </h1>
          <p className="text-sm leading-relaxed text-white/90 drop-shadow-sm sm:text-base">
            Use Clear to reset, backspace to fix a digit, and chain operations like
            on a handheld calculator.
          </p>
        </motion.div>
        <Calculator />
      </motion.main>
    </div>
  );
}
