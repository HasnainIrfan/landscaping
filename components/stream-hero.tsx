"use client"

import { motion } from "framer-motion"
import { Activity, Radio, RefreshCw, Wifi } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface StreamHeroProps {
  onRetryDemo: () => void
  className?: string
}

export function StreamHero({ onRetryDemo, className }: StreamHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,oklch(0.55_0.22_264_/_0.35),transparent_45%),radial-gradient(circle_at_80%_10%,oklch(0.65_0.19_200_/_0.3),transparent_40%),radial-gradient(circle_at_50%_80%,oklch(0.45_0.15_280_/_0.25),transparent_50%)]"
      />
      <div className="mx-auto flex max-w-5xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-md"
          >
            <Activity className="size-3.5 text-emerald-500" aria-hidden />
            Live updates without losing the thread
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            When the stream pauses, the interface shouldn’t vanish.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            “Connection to stream lost” usually means the transport closed before the
            browser finished painting the next chunk. This page runs entirely on the
            client so previews stay interactive: keep cached content visible, show
            state, and retry without a full reload.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="flex flex-wrap gap-3"
          >
            <Button type="button" size="lg" className="rounded-full px-6" onClick={onRetryDemo}>
              <motion.span
                aria-hidden
                className="inline-flex"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              >
                <RefreshCw className="size-4" />
              </motion.span>
              Run recover animation
            </Button>
            <a
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "inline-flex rounded-full px-6"
              )}
              href="https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events#retry"
              rel="noreferrer"
              target="_blank"
            >
              Read SSE retry guidance
            </a>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="relative w-full max-w-md rounded-2xl border border-white/10 bg-gradient-to-br from-card/90 via-card/40 to-background/20 p-6 shadow-2xl backdrop-blur-xl dark:border-white/5"
        >
          <div className="flex items-center justify-between text-sm font-medium">
            <span className="flex items-center gap-2">
              <Wifi className="size-4 text-sky-400" aria-hidden />
              Transport health
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Client-rendered
            </span>
          </div>
          <div className="mt-6 space-y-4">
            {[72, 48, 88].map((width, i) => (
              <motion.div
                key={width}
                className="h-2 rounded-full bg-muted"
                initial={{ width: 0 }}
                animate={{ width: `${width}%` }}
                transition={{ duration: 0.8, delay: 0.25 + i * 0.08 }}
              />
            ))}
          </div>
          <div className="mt-6 flex items-center gap-3 rounded-xl border border-dashed border-border/70 bg-background/40 p-4 text-sm text-muted-foreground">
            <Radio className="size-5 shrink-0 text-violet-400" aria-hidden />
            <p>
              Streaming UIs should degrade to the last good frame, surface exponential
              backoff, and only replace content after a successful handshake.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
