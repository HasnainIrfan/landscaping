"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Delete, Equal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Operator = "+" | "−" | "×" | "÷";

const evaluate = (a: number, b: number, op: Operator): number => {
  switch (op) {
    case "+":
      return a + b;
    case "−":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return b === 0 ? Number.NaN : a / b;
    default:
      return b;
  }
};

const formatDisplay = (value: number): string => {
  if (Number.isNaN(value)) {
    return "Cannot divide by zero";
  }
  if (!Number.isFinite(value)) {
    return "Error";
  }
  const rounded = Math.round(value * 1e12) / 1e12;
  const str = String(rounded);
  if (str.length > 12) {
    return rounded.toExponential(6);
  }
  return str;
};

const padDisplay = (raw: string): string => {
  if (raw === "" || raw === "Cannot divide by zero" || raw === "Error") {
    return raw || "0";
  }
  return raw;
};

export function CalculatorPanel() {
  const [display, setDisplay] = useState("0");
  const [stored, setStored] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [overwrite, setOverwrite] = useState(true);

  const clearAll = useCallback(() => {
    setDisplay("0");
    setStored(null);
    setOperator(null);
    setOverwrite(true);
  }, []);

  const inputDigit = useCallback(
    (digit: string) => {
      if (display === "Cannot divide by zero" || display === "Error") {
        setDisplay(digit);
        setStored(null);
        setOperator(null);
        setOverwrite(false);
        return;
      }
      if (overwrite) {
        setDisplay(digit);
        setOverwrite(false);
        return;
      }
      if (digit === "." && display.includes(".")) {
        return;
      }
      if (display === "0" && digit !== ".") {
        setDisplay(digit);
        return;
      }
      setDisplay((prev) => prev + digit);
    },
    [display, overwrite]
  );

  const inputOperator = useCallback(
    (next: Operator) => {
      if (display === "Cannot divide by zero" || display === "Error") {
        return;
      }
      const current = Number.parseFloat(display);
      if (Number.isNaN(current)) {
        return;
      }
      if (stored !== null && operator !== null && !overwrite) {
        const result = evaluate(stored, current, operator);
        setDisplay(formatDisplay(result));
        setStored(Number.isNaN(result) ? null : result);
        setOperator(Number.isNaN(result) ? null : next);
        setOverwrite(true);
        return;
      }
      setStored(current);
      setOperator(next);
      setOverwrite(true);
    },
    [display, operator, overwrite, stored]
  );

  const equals = useCallback(() => {
    if (display === "Cannot divide by zero" || display === "Error") {
      return;
    }
    if (stored === null || operator === null) {
      return;
    }
    const current = Number.parseFloat(display);
    if (Number.isNaN(current)) {
      return;
    }
    const result = evaluate(stored, current, operator);
    setDisplay(formatDisplay(result));
    setStored(null);
    setOperator(null);
    setOverwrite(true);
  }, [display, operator, stored]);

  const backspace = useCallback(() => {
    if (overwrite || display === "Cannot divide by zero" || display === "Error") {
      return;
    }
    if (display.length <= 1) {
      setDisplay("0");
      setOverwrite(true);
      return;
    }
    setDisplay((prev) => prev.slice(0, -1));
  }, [display, overwrite]);

  const digitKeys = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0"];

  const headerLabel = "Simple Calculator";

  return (
    <div className="relative w-full max-w-sm">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-fuchsia-500/25 via-violet-500/20 to-cyan-400/25 blur-2xl md:-inset-10"
      />
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
      >
        <Card
          className={cn(
            "relative overflow-hidden border-white/15 bg-gradient-to-b from-card/95 to-card/80 shadow-2xl shadow-violet-500/15 ring-white/10 backdrop-blur-xl",
            "dark:border-white/10 dark:from-card/90 dark:to-card/70 dark:shadow-violet-900/30"
          )}
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-20%,rgba(168,85,247,0.22),transparent_55%)]"
          />
          <CardHeader className="relative z-10 border-b border-white/10 pb-4 dark:border-white/5">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calculator className="size-5 text-violet-500 dark:text-violet-400" aria-hidden />
              <p className="text-xs font-semibold uppercase tracking-[0.2em]">
                {headerLabel}
              </p>
            </div>
            <div
              className={cn(
                "mt-4 min-h-[4.25rem] rounded-xl bg-gradient-to-br from-background/80 to-muted/40 px-4 py-3 font-mono text-3xl font-semibold tabular-nums tracking-tight text-foreground shadow-inner ring-1 ring-inset ring-white/10 sm:text-4xl",
                "dark:from-background/60 dark:to-muted/25"
              )}
              role="status"
              aria-live="polite"
              aria-label={`Display reads ${padDisplay(display)}`}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={display}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="block truncate text-right"
                >
                  {padDisplay(display)}
                </motion.span>
              </AnimatePresence>
            </div>
          </CardHeader>
          <CardContent className="relative z-10 grid gap-3 pt-4">
            <div className="grid grid-cols-4 gap-2">
              <motion.div className="col-span-2" whileTap={{ scale: 0.97 }}>
                <Button
                  type="button"
                  variant="secondary"
                  className="h-12 w-full rounded-xl bg-muted/80 text-sm font-semibold shadow-sm hover:bg-muted"
                  onClick={clearAll}
                >
                  Clear
                </Button>
              </motion.div>
              <motion.div whileTap={{ scale: 0.97 }}>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-12 rounded-xl border-white/15 bg-background/60 hover:bg-muted/80 dark:border-white/10"
                  onClick={backspace}
                  aria-label="Backspace"
                >
                  <Delete className="size-5" />
                </Button>
              </motion.div>
              <motion.div whileTap={{ scale: 0.97 }}>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-12 rounded-xl border-white/15 bg-background/60 font-semibold text-violet-600 hover:bg-violet-500/10 dark:border-white/10 dark:text-violet-400"
                  onClick={() => inputOperator("÷")}
                  aria-label="Divide"
                >
                  ÷
                </Button>
              </motion.div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {digitKeys.slice(0, 3).map((d) => (
                <motion.div key={d} whileTap={{ scale: 0.94 }}>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-12 w-full rounded-xl border-white/15 bg-background/50 text-lg font-semibold hover:bg-muted/70 dark:border-white/10"
                    onClick={() => inputDigit(d)}
                  >
                    {d}
                  </Button>
                </motion.div>
              ))}
              <motion.div whileTap={{ scale: 0.97 }}>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-12 rounded-xl border-white/15 bg-background/60 font-semibold text-violet-600 hover:bg-violet-500/10 dark:border-white/10 dark:text-violet-400"
                  onClick={() => inputOperator("×")}
                  aria-label="Multiply"
                >
                  ×
                </Button>
              </motion.div>

              {digitKeys.slice(3, 6).map((d) => (
                <motion.div key={d} whileTap={{ scale: 0.94 }}>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-12 w-full rounded-xl border-white/15 bg-background/50 text-lg font-semibold hover:bg-muted/70 dark:border-white/10"
                    onClick={() => inputDigit(d)}
                  >
                    {d}
                  </Button>
                </motion.div>
              ))}
              <motion.div whileTap={{ scale: 0.97 }}>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-12 rounded-xl border-white/15 bg-background/60 font-semibold text-violet-600 hover:bg-violet-500/10 dark:border-white/10 dark:text-violet-400"
                  onClick={() => inputOperator("−")}
                  aria-label="Subtract"
                >
                  −
                </Button>
              </motion.div>

              {digitKeys.slice(6, 9).map((d) => (
                <motion.div key={d} whileTap={{ scale: 0.94 }}>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-12 w-full rounded-xl border-white/15 bg-background/50 text-lg font-semibold hover:bg-muted/70 dark:border-white/10"
                    onClick={() => inputDigit(d)}
                  >
                    {d}
                  </Button>
                </motion.div>
              ))}
              <motion.div whileTap={{ scale: 0.97 }}>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-12 rounded-xl border-white/15 bg-background/60 font-semibold text-violet-600 hover:bg-violet-500/10 dark:border-white/10 dark:text-violet-400"
                  onClick={() => inputOperator("+")}
                  aria-label="Add"
                >
                  +
                </Button>
              </motion.div>

              <motion.div whileTap={{ scale: 0.94 }}>
                <Button
                  type="button"
                  variant="outline"
                  className="col-span-2 h-12 w-full rounded-xl border-white/15 bg-background/50 text-lg font-semibold hover:bg-muted/70 dark:border-white/10"
                  onClick={() => inputDigit("0")}
                >
                  0
                </Button>
              </motion.div>
              <motion.div whileTap={{ scale: 0.94 }}>
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 w-full rounded-xl border-white/15 bg-background/50 text-lg font-semibold hover:bg-muted/70 dark:border-white/10"
                  onClick={() => inputDigit(".")}
                >
                  .
                </Button>
              </motion.div>
              <motion.div whileTap={{ scale: 0.97 }}>
                <Button
                  type="button"
                  className="size-12 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/35 hover:from-violet-500 hover:to-fuchsia-500 dark:shadow-violet-900/40"
                  size="icon"
                  onClick={equals}
                  aria-label="Equals"
                >
                  <Equal className="size-5" />
                </Button>
              </motion.div>
            </div>

            <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
              Tap digits and operators. Clear resets everything. Backspace removes one character.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
