"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowRight,
  Boxes,
  Sparkles,
  Zap,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardIcon,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

const FOCUS_AREAS = [
  {
    id: "rsc",
    label: "Server components",
    title: "Ship HTML from the server by default",
    body: "React Server Components let you load data close to your source systems, stream the response, and keep client JavaScript focused on interaction—not on rebuilding static structure in the browser.",
  },
  {
    id: "routing",
    label: "App Router",
    title: "Nested layouts without client ceremony",
    body: "File-system routing, shared segments, and streaming boundaries compose naturally. Parallel routes and intercepting routes power modals and shells while preserving shareable URLs.",
  },
  {
    id: "motion",
    label: "Polished UX",
    title: "Motion with accessible defaults",
    body: "Framer Motion pairs well with CSS-first foundations: choreograph subtle entrance timing, cross-fade dependent UI with AnimatePresence, and keep large gradients GPU-friendly on mobile. Pair with prefers-reduced-motion media queries in production.",
  },
] as const

const CAPABILITIES = [
  {
    icon: Zap,
    title: "Edge-ready builds",
    description:
      "Next.js optimizes your route graph into predictable bundles, static segments where possible, and dynamic islands where your product needs personalization.",
  },
  {
    icon: Boxes,
    title: "Composable UI primitives",
    description:
      "shadcn/ui gives you ownership of the source—Tailwind tokens, accessible controls, and variants you can tune without fighting a black-box component library.",
  },
  {
    icon: Sparkles,
    title: "Design systems that scale",
    description:
      "Pair semantic color tokens with motion presets so marketing, product, and dashboards stay visually aligned as you add new surfaces.",
  },
] as const

export function AuroraLanding() {
  const [activeId, setActiveId] =
    useState<(typeof FOCUS_AREAS)[number]["id"]>("rsc")
  const active = FOCUS_AREAS.find((item) => item.id === activeId) ?? FOCUS_AREAS[0]

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-background">
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10",
          "bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,oklch(0.72_0.17_280/0.35),transparent_55%)]",
          "dark:bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,oklch(0.55_0.22_280/0.45),transparent_55%)]"
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 opacity-70",
          "bg-[radial-gradient(circle_at_80%_20%,oklch(0.85_0.12_200/0.25),transparent_50%)]",
          "dark:bg-[radial-gradient(circle_at_80%_20%,oklch(0.45_0.15_200/0.35),transparent_50%)]"
        )}
      />

      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 pb-24 pt-16 sm:px-6 lg:gap-24 lg:px-8 lg:pt-24">
        <header className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-md sm:text-sm">
              <Sparkles className="size-4 text-primary" aria-hidden />
              Production-grade Next.js surface
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Craft fast pages with server-first React and tactile motion.
            </h1>
            <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              This stack combines the App Router, Tailwind CSS v4 design tokens,
              accessible shadcn/ui controls, and Framer Motion so you can ship
              interfaces that feel alive without sacrificing performance budgets.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button type="button" size="lg" className="gap-2">
                Start building
                <ArrowRight className="size-4" aria-hidden />
              </Button>
              <Button type="button" size="lg" variant="outline">
                View patterns
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/15 via-transparent to-chart-2/20 blur-2xl" />
            <Card className="relative border-border/50 bg-card/80 shadow-lg backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-lg">Interactive focus</CardTitle>
                <CardDescription>
                  Swap contexts with preserved layout—AnimatePresence keeps exits
                  smooth while buttons stay keyboard reachable.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Focus areas">
                  {FOCUS_AREAS.map((item) => {
                    const isActive = item.id === activeId
                    return (
                      <Button
                        key={item.id}
                        type="button"
                        variant={isActive ? "default" : "outline"}
                        size="sm"
                        className="rounded-full"
                        onClick={() => setActiveId(item.id)}
                        role="tab"
                        aria-selected={isActive}
                      >
                        {item.label}
                      </Button>
                    )
                  })}
                </div>
                <div className="relative min-h-[140px] overflow-hidden rounded-xl border border-dashed border-border/60 bg-muted/30 p-5 sm:min-h-[120px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="space-y-2"
                    >
                      <p className="text-sm font-medium text-foreground">
                        {active.title}
                      </p>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {active.body}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </header>

        <section aria-labelledby="capabilities-heading" className="space-y-8">
          <div className="max-w-2xl space-y-3">
            <h2
              id="capabilities-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              What this foundation optimizes for
            </h2>
            <p className="text-muted-foreground sm:text-lg">
              Each card pairs a concrete engineering benefit with a product
              outcome—no filler, just decisions you will revisit as traffic grows.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Card className="h-full border-border/60 bg-card/90 shadow-md backdrop-blur-sm transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <CardIcon className="rounded-lg bg-primary/10 p-2 text-primary">
                      <item.icon aria-hidden />
                    </CardIcon>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
