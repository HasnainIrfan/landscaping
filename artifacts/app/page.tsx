"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { StreamHero } from "@/components/stream-hero"
import {
  StreamStatusRibbon,
  type StreamBannerPhase,
} from "@/components/stream-status-ribbon"
import { StreamTipCards } from "@/components/stream-tip-cards"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const RECOVER_MS = 950
const HOLD_OK_MS = 1700

export default function Page() {
  const [banner, setBanner] = useState<StreamBannerPhase>("idle")
  const timersRef = useRef<number[]>([])

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  useEffect(() => {
    return () => clearTimers()
  }, [clearTimers])

  const handleRetryDemo = useCallback(() => {
    clearTimers()
    setBanner("recovering")
    timersRef.current.push(
      window.setTimeout(() => {
        setBanner("ok")
      }, RECOVER_MS)
    )
    timersRef.current.push(
      window.setTimeout(() => {
        setBanner("idle")
      }, RECOVER_MS + HOLD_OK_MS)
    )
  }, [clearTimers])

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      <StreamStatusRibbon phase={banner} />
      <StreamHero onRetryDemo={handleRetryDemo} />
      <StreamTipCards />
      <footer className="border-t border-border/60 bg-muted/30 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Stream Recovery Studio</p>
            <p className="max-w-xl leading-relaxed">
              Built with client components so hosted previews avoid brittle React Server
              Component streaming. Pair this UI with idempotent reconnect handlers in your
              API route or edge worker.
            </p>
          </div>
          <a
            className={cn(
              buttonVariants({ variant: "secondary" }),
              "inline-flex rounded-full"
            )}
            href="https://html.spec.whatwg.org/multipage/server-sent-events.html#sse-processing-model"
            rel="noreferrer"
            target="_blank"
          >
            WHATWG SSE processing model
          </a>
        </div>
      </footer>
    </div>
  )
}
