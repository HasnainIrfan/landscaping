"use client"

import { motion } from "framer-motion"
import { CircuitBoard, Gauge, ShieldCheck, Unplug } from "lucide-react"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const TIPS = [
  {
    title: "Hold the last rendered frame",
    body: "If a chunk never arrives, keep showing the previous UI and dim interactive regions until the reader catches up. Users perceive a frozen panel as recoverable; a blank shell feels broken.",
    icon: ShieldCheck,
  },
  {
    title: "Retry with disciplined backoff",
    body: "Fire a single reconnect timer, not a stampede of requests. Exponential delays with a jittered cap protect your API and stop the preview proxy from evicting the session.",
    icon: Gauge,
  },
  {
    title: "Isolate transport from presentation",
    body: "Let hooks or workers own the EventSource or fetch stream. Components should subscribe to immutable snapshots so a transport reset does not remount your layout tree.",
    icon: CircuitBoard,
  },
  {
    title: "Surface the failure in plain language",
    body: "Replace opaque errors with a concise banner: what happened, whether data may be stale, and the exact retry affordance. Accessibility matters—announce the change to screen readers.",
    icon: Unplug,
  },
] as const

interface StreamTipCardsProps {
  className?: string
}

export function StreamTipCards({ className }: StreamTipCardsProps) {
  return (
    <section className={cn("px-4 pb-20 sm:px-6 lg:px-8", className)}>
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-violet-500 dark:text-violet-300">
            Field notes
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Patterns teams use after a stream drops mid-flight.
          </h2>
          <p className="text-muted-foreground text-pretty leading-relaxed">
            These are production lessons from chat widgets, collaborative editors, and AI
            copilots that multiplex responses over HTTP/2. None of them require
            placeholder copy—each tactic maps to something you can instrument today.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {TIPS.map((tip, index) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <Card className="h-full border-border/70 bg-card/80 shadow-lg backdrop-blur-md transition hover:border-violet-500/35">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-300">
                      <tip.icon className="size-5" aria-hidden />
                    </span>
                    <div className="space-y-1">
                      <p className="font-semibold leading-snug">{tip.title}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{tip.body}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
