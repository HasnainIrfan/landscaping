"use client";

import { SimpleCalculator } from "@/components/simple-calculator";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function Page() {
  return (
    <div
      className={cn(
        "relative flex min-h-svh items-center justify-center overflow-hidden px-4 py-10 sm:px-6 sm:py-14",
        "bg-gradient-to-br from-slate-950 via-violet-950 to-fuchsia-950",
        "text-foreground"
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(167,139,250,0.35),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(236,72,153,0.25),transparent_50%)]"
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute -left-32 top-1/4 size-96 rounded-full bg-fuchsia-500/30 blur-3xl"
        animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute -right-24 bottom-1/4 size-80 rounded-full bg-cyan-400/25 blur-3xl"
        animate={{ scale: [1.08, 1, 1.08], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <SimpleCalculator />
      </motion.div>
    </div>
  );
}
