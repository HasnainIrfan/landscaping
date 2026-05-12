"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import { SimpleCalculator } from "@/components/simple-calculator";
import { cn } from "@/lib/utils";

export default function Page() {
  return (
    <div
      className={cn(
        "relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-10",
        "bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500",
        "text-foreground"
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0 opacity-40",
          "bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.35),_transparent_55%)]",
          "dark:bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.12),_transparent_50%)]"
        )}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute -top-24 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-white/25 blur-3xl dark:bg-white/10"
        animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute bottom-0 right-0 size-[22rem] translate-x-1/3 translate-y-1/3 rounded-full bg-cyan-300/35 blur-3xl dark:bg-cyan-400/15"
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <main className="relative z-10 flex w-full max-w-lg flex-col items-center gap-8">
        <motion.header
          className="text-center text-white drop-shadow-sm"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="size-7 sm:size-8" aria-hidden />
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Quick math
            </h1>
          </div>
          <p className="mt-2 max-w-md text-sm text-white/90 sm:text-base">
            Crunch everyday numbers with a clear display, satisfying motion, and
            a layout that fits your phone or desktop.
          </p>
        </motion.header>

        <SimpleCalculator />
      </main>
    </div>
  );
}
