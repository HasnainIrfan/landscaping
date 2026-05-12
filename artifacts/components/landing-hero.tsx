"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Radio } from "lucide-react";

export function LandingHero() {
  return (
    <section className="relative isolate mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-16 pt-20 sm:px-6 lg:px-8 lg:pb-24 lg:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-none"
      >
        <div className="absolute -left-1/4 top-0 h-[28rem] w-[28rem] rounded-full bg-linear-to-br from-violet-500/25 via-fuchsia-400/15 to-transparent blur-3xl" />
        <div className="absolute -right-1/4 bottom-0 h-[24rem] w-[24rem] rounded-full bg-linear-to-tl from-cyan-500/20 via-sky-500/10 to-transparent blur-3xl" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex max-w-3xl flex-col gap-6"
      >
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-foreground/90 backdrop-blur-md dark:border-white/10">
          <Radio className="size-3.5 text-violet-400" aria-hidden />
          When the preview says “Connection to stream lost”
        </span>
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Keep live updates flowing without silent failures.
        </h1>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Streaming UIs fail when the transport drops: SSE closes, WebSockets
          idle out, or the edge proxy resets a long poll. Surface the state,
          retry with intent, and queue work so users never stare at a frozen
          screen again.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" size="lg" className="gap-2 rounded-full px-6">
            Review your reconnect path
            <ArrowRight className="size-4" aria-hidden />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="rounded-full border-white/15 bg-white/5 backdrop-blur-sm"
          >
            Inspect last-mile proxies
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
