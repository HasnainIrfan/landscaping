"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calculator as CalculatorIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export interface CalculatorDisplayProps {
  value: string;
  isError: boolean;
}

export const CalculatorDisplay = ({ value, isError }: CalculatorDisplayProps) => {
  const isLong = value.length > 10;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 p-4 sm:p-5",
        "shadow-inner shadow-black/60 dark:from-stone-950 dark:via-zinc-900 dark:to-black",
      )}
    >
      <div className="mb-2 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500 sm:text-xs">
        <span className="flex items-center gap-1.5 text-zinc-400">
          <CalculatorIcon className="size-3.5 opacity-80" aria-hidden />
          Display
        </span>
        <span className="text-zinc-500">Result</span>
      </div>
      <div
        className={cn(
          "min-h-[3rem] text-right font-mono tabular-nums tracking-tight text-white sm:min-h-[3.5rem]",
          isLong ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl md:text-5xl",
          isError && "text-rose-300",
        )}
        role="status"
        aria-live="polite"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={value}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="inline-block w-full break-all"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,92,246,0.15),_transparent_55%)]"
        animate={{ opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};
