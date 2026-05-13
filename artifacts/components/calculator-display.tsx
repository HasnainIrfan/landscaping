"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator as CalculatorIcon,
  Sparkles,
} from "lucide-react";
import type { JSX } from "react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CalculatorDisplayProps {
  caption: string;
  valueText: string;
  isErrorLine: boolean;
}

export function CalculatorDisplay({
  caption,
  valueText,
  isErrorLine,
}: CalculatorDisplayProps): JSX.Element {
  return (
    <Card
      size="sm"
      className={cn(
        "gap-5 border-white/35 bg-gradient-to-br from-white/78 via-white/65 to-white/52 text-slate-900 shadow-[0_34px_80px_-38px_rgb(139_92_246_/_0.9)] backdrop-blur-2xl ring-2 ring-white/45",
        "dark:border-white/10 dark:from-zinc-900/76 dark:via-zinc-900/72 dark:to-zinc-900/62 dark:text-zinc-50 dark:shadow-[0_34px_80px_-40px_rgb(30_58_138_/_0.75)] dark:ring-white/10",
      )}
    >
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 pb-2">
        <div className="flex items-center gap-2">
          <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-indigo-500 shadow-lg shadow-indigo-500/40 ring-1 ring-white/50">
            <CalculatorIcon className="size-5 text-white drop-shadow-md" aria-hidden />
          </div>
          <div className="select-none leading-tight">
            <div className="flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-zinc-400">
              <Sparkles className="size-3.5 shrink-0" aria-hidden />
              <span>Precision&nbsp;calculator</span>
            </div>
            <p className="text-sm font-semibold text-slate-800 dark:text-zinc-100">
              Everyday arithmetic — fast, tactile, effortless
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="grid gap-3 pt-0">
        <div className="min-h-[1.375rem] text-right text-[0.7rem] font-medium uppercase tracking-wide text-indigo-500/90 dark:text-sky-400/95">
          {caption.trim().length > 0 ? (
            <span className="line-clamp-2 tabular-nums">{caption}</span>
          ) : (
            <span className="text-indigo-300/80 dark:text-zinc-500">
              Decimal math with chain operations
            </span>
          )}
        </div>

        <div
          aria-live="polite"
          className={cn(
            "relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-950 p-6 text-white shadow-inner ring-1 ring-white/20",
          )}
        >
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-36 size-96 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12),transparent_65%)]"
            animate={{
              opacity: [0.45, 0.75, 0.45],
              scale: [1, 1.08, 1],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative flex min-h-[4.5rem] items-end justify-end">
            <AnimatePresence mode="wait">
              <motion.span
                key={valueText}
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.25, 0.8, 0.35, 1] }}
                className={cn(
                  "relative text-right font-mono tracking-tight break-all text-4xl md:text-[2.9rem]",
                  "drop-shadow-[0_12px_28px_rgb(139_92_246_/_0.45)]",
                  isErrorLine && "text-rose-50",
                )}
              >
                {valueText}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
