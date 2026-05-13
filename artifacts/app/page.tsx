"use client";

import { motion } from "framer-motion";

import { CalculatorPanel } from "@/components/calculator";
import { cn } from "@/lib/utils";

export default function Page() {
  return (
    <div
      className={cn(
        "relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12 sm:px-6",
        "bg-gradient-to-br from-slate-950 via-violet-950/80 to-fuchsia-950/90",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(192,132,252,0.35),transparent)]",
        "after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_20%_80%,rgba(34,211,238,0.12),transparent_50%)]"
      )}
    >
      <motion.div
        className="relative z-10 flex w-full flex-col items-center gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <header className="max-w-lg text-center">
          <motion.h1
            className="bg-gradient-to-r from-cyan-200 via-violet-200 to-fuchsia-200 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 24 }}
          >
            Quick math, beautiful glass
          </motion.h1>
          <motion.p
            className="mt-3 text-sm text-violet-100/75 sm:text-base"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            A responsive arithmetic calculator with addition, subtraction,
            multiplication, and division — built with Next.js and shadcn/ui.
          </motion.p>
        </header>

        <CalculatorPanel />

        <motion.footer
          className="text-center text-xs text-violet-200/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          Keyboard-friendly buttons · Animated display · Works on phones and desktops
        </motion.footer>
      </motion.div>
    </div>
  );
}
