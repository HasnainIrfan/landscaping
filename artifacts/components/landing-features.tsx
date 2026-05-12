"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, RefreshCw, ShieldCheck, WifiOff } from "lucide-react";

const items = [
  {
    title: "Heartbeat and health checks",
    body: "Send lightweight pings on a fixed cadence so intermediaries do not treat the connection as idle. Pair them with server-side keep-alive settings on load balancers and reverse proxies.",
    icon: Activity,
    accent: "from-emerald-400/30 to-teal-500/10",
  },
  {
    title: "Reconnect with exponential backoff",
    body: "After a drop, wait a short jittered interval, then double the delay up to a cap. Cap total attempts and show a surfaced banner instead of silently retrying forever in the background.",
    icon: RefreshCw,
    accent: "from-amber-400/25 to-orange-500/10",
  },
  {
    title: "Graceful degradation and replay",
    body: "Persist outgoing actions in IndexedDB or your API’s outbox so nothing disappears mid-flight. When the socket returns, replay deltas with idempotency keys.",
    icon: ShieldCheck,
    accent: "from-violet-400/30 to-purple-500/10",
  },
  {
    title: "Visible connection truth",
    body: "Bind UI to real transport state: connecting, open, reconnecting, or failed. Distinguish a slow network from a dead stream so the “Connection to stream lost” message matches what users experience.",
    icon: WifiOff,
    accent: "from-sky-400/25 to-blue-500/10",
  },
];

export function LandingFeatures() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.45 }}
        className="mb-10 max-w-2xl text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
      >
        Turn fragile streams into observable, recoverable sessions.
      </motion.h2>
      <AnimatePresence>
        <div className="grid gap-6 sm:grid-cols-2">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Card
                  className={cn(
                    "h-full border-white/10 bg-white/60 shadow-lg shadow-black/5 backdrop-blur-md dark:bg-white/5 dark:shadow-black/40"
                  )}
                >
                  <CardHeader className="flex flex-row items-start gap-4 pb-2">
                    <div
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ring-1 ring-inset ring-white/20",
                        item.accent
                      )}
                    >
                      <Icon className="size-5 text-foreground" aria-hidden />
                    </div>
                    <div className="space-y-1">
                      <div className="text-base font-semibold leading-snug">
                        {item.title}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </AnimatePresence>
    </section>
  );
}
