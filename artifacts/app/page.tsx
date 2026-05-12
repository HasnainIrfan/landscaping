"use client";

import { LandingFeatures } from "@/components/landing-features";
import { LandingHero } from "@/components/landing-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Cable } from "lucide-react";

export default function Page() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col overflow-x-hidden bg-linear-to-b from-background via-background to-muted/40">
      <LandingHero />
      <LandingFeatures />
      <footer className="border-t border-border/60 bg-background/80 px-4 py-12 backdrop-blur-md sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-lg space-y-3"
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Next steps
            </p>
            <p className="text-base leading-relaxed text-foreground">
              Wire these patterns into your fetchers, socket hooks, and edge
              config. The preview environment will stay warm as long as your
              client honestly reflects transport health.
            </p>
          </motion.div>
          <AnimatePresence mode="wait">
            <motion.div
              key="cta"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="w-full max-w-md"
            >
              <Card className="border-white/10 bg-white/50 shadow-xl shadow-black/10 backdrop-blur-md dark:bg-white/5 dark:shadow-black/30">
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Cable className="size-4 text-cyan-500" aria-hidden />
                    Ship with observable streams
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
                  <p>
                    Log open, close, and error events from the client and
                    correlate them with server access logs to find half-open
                    connections.
                  </p>
                  <Button
                    type="button"
                    variant="secondary"
                    className={cn(
                      "w-full justify-center gap-2 rounded-lg sm:w-auto"
                    )}
                  >
                    <BookOpen className="size-4" aria-hidden />
                    Read the Next.js data fetching guide
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>
      </footer>
    </div>
  );
}
