"use client"

import { AnimatePresence, motion } from "framer-motion"
import { CheckCircle2, Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

export type StreamBannerPhase = "idle" | "recovering" | "ok"

interface StreamStatusRibbonProps {
  phase: StreamBannerPhase
  className?: string
}

export function StreamStatusRibbon({ phase, className }: StreamStatusRibbonProps) {
  if (phase === "idle") {
    return null
  }

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:top-6",
        className
      )}
    >
      <AnimatePresence mode="wait">
        {phase === "recovering" ? (
          <motion.div
            key="recovering"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="pointer-events-auto flex items-center gap-3 rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-950 shadow-lg backdrop-blur-md dark:text-amber-50"
          >
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Rebinding the preview session…
          </motion.div>
        ) : null}
        {phase === "ok" ? (
          <motion.div
            key="ok"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="pointer-events-auto flex items-center gap-3 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-950 shadow-lg backdrop-blur-md dark:text-emerald-50"
          >
            <CheckCircle2 className="size-4" aria-hidden />
            Stream context restored. Cached UI kept visible throughout.
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
