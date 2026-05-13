"use client";

import { motion } from "framer-motion";

import { CalculatorDisplay } from "@/components/calculator-display";
import { CalculatorKeypad } from "@/components/calculator-keypad";
import { Card, CardContent } from "@/components/ui/card";
import { useCalculator } from "@/hooks/use-calculator";
import { cn } from "@/lib/utils";

export function CalculatorApp() {
  const [state, dispatch] = useCalculator();
  const hasErrorState = state.error;
  const subtitle = state.expressionHead;
  const caption = state.error ? "Clear to start a new expression" : subtitle;

  return (
    <div className="relative isolate min-h-dvh w-full overflow-hidden bg-gradient-to-br from-fuchsia-600 via-violet-600 to-sky-700 text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(255,255,255,0.28),transparent_45%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_85%,rgba(14,165,233,0.28),transparent_40%)] opacity-90"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-slate-950/40 to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col gap-7 px-5 py-12 sm:gap-8 sm:py-16 lg:max-w-lg">
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.25, 0.8, 0.35, 1] }}
          className="space-y-4 text-center text-white drop-shadow-sm"
        >
          <p className="text-[0.67rem] uppercase tracking-[0.52em] text-white/80">
            Focused tools
          </p>
          <div className="mx-auto max-w-md space-y-3">
            <h1 className="text-balance font-semibold text-3xl tracking-tight text-white sm:text-[2.1rem]">
              A quiet desk companion for numbers that stay honest
            </h1>
            <p className="text-balance text-[0.96rem] leading-relaxed text-white/90">
              Tap through grocery splits, photo budgets, and quick estimates with
              tactile motion and a calming gradient stage tailored for small screens
              first.
            </p>
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.08, ease: [0.26, 0.86, 0.36, 1] }}
          className="flex flex-col gap-5"
        >
          <CalculatorDisplay
            caption={caption}
            valueText={state.display}
            isErrorLine={hasErrorState}
          />

          <Card
            size="sm"
            className={cn(
              "border-white/30 bg-gradient-to-br from-white/74 via-white/62 to-white/45 backdrop-blur-2xl ring-2 ring-white/36 dark:border-white/15 dark:from-zinc-900/74 dark:via-zinc-900/65 dark:to-zinc-900/55 dark:ring-white/12",
            )}
          >
            <CardContent className="pt-6">
              <CalculatorKeypad isLocked={hasErrorState} onAct={dispatch} />
            </CardContent>
          </Card>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.45 }}
          className="pb-6 text-center text-[0.72rem] uppercase tracking-[0.26em] text-white/70"
        >
          Tip: Rotate your phone for a wider keypad grid on compact viewports.
        </motion.footer>
      </div>
    </div>
  );
}
