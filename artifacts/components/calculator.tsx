"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Calculator as CalculatorIcon, Delete } from "lucide-react";

type Operation = "+" | "-" | "*" | "/";

interface CalculatorState {
  display: string;
  stored: number | null;
  pendingOp: Operation | null;
  fresh: boolean;
}

const initialState: CalculatorState = {
  display: "0",
  stored: null,
  pendingOp: null,
  fresh: false,
};

function applyOperation(a: number, b: number, op: Operation): number {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? Number.NaN : a / b;
    default:
      return b;
  }
}

function formatResult(value: number): string {
  if (Number.isNaN(value)) {
    return "Cannot divide by zero";
  }
  if (!Number.isFinite(value)) {
    return "Out of range";
  }
  const abs = Math.abs(value);
  if (abs !== 0 && (abs >= 1e12 || abs < 1e-9)) {
    return value.toExponential(6);
  }
  const rounded = Math.round(value * 1e10) / 1e10;
  const text = String(rounded);
  return text.length > 14 ? rounded.toPrecision(10) : text;
}

function flushPending(next: CalculatorState): CalculatorState {
  if (next.pendingOp !== null && next.stored !== null && !next.fresh) {
    const current = Number.parseFloat(next.display.replace(",", ""));
    const result = applyOperation(next.stored, current, next.pendingOp);
    return {
      display: formatResult(result),
      stored: result,
      pendingOp: null,
      fresh: true,
    };
  }
  return next;
}

const padDefinition: ReadonlyArray<{
  label: string;
  role: "digit" | "decimal" | "op" | "equals" | "clear" | "back";
  value?: string;
  className?: string;
  colSpan?: 1 | 2;
}> = [
  { label: "AC", role: "clear", className: "text-rose-600 dark:text-rose-400" },
  {
    label: "",
    role: "back",
    className: "text-muted-foreground",
  },
  { label: "÷", role: "op", value: "/" },
  { label: "×", role: "op", value: "*" },
  { label: "7", role: "digit", value: "7" },
  { label: "8", role: "digit", value: "8" },
  { label: "9", role: "digit", value: "9" },
  { label: "−", role: "op", value: "-" },
  { label: "4", role: "digit", value: "4" },
  { label: "5", role: "digit", value: "5" },
  { label: "6", role: "digit", value: "6" },
  { label: "+", role: "op", value: "+" },
  { label: "1", role: "digit", value: "1" },
  { label: "2", role: "digit", value: "2" },
  { label: "3", role: "digit", value: "3" },
  { label: "=", role: "equals", className: "h-full min-h-[7.25rem]" },
  { label: "0", role: "digit", value: "0", colSpan: 2 },
  { label: ".", role: "decimal" },
];

export function Calculator() {
  const [state, setState] = useState<CalculatorState>(initialState);

  const appendDigit = (digit: string) => {
    setState((prev) => {
      if (prev.display === "Cannot divide by zero" || prev.display === "Out of range") {
        return { ...initialState, display: digit, fresh: false };
      }
      if (prev.fresh) {
        return { ...prev, display: digit === "0" ? "0" : digit, fresh: false };
      }
      if (prev.display === "0" && digit !== "0") {
        return { ...prev, display: digit };
      }
      const nextDisplay = `${prev.display}${digit}`;
      if (nextDisplay.replace(".", "").length > 16) {
        return prev;
      }
      return { ...prev, display: nextDisplay };
    });
  };

  const appendDecimal = () => {
    setState((prev) => {
      if (
        prev.display === "Cannot divide by zero" ||
        prev.display === "Out of range"
      ) {
        return { ...initialState, display: "0.", fresh: false };
      }
      if (prev.fresh) {
        return { ...prev, display: "0.", fresh: false };
      }
      if (prev.display.includes(".")) {
        return prev;
      }
      return { ...prev, display: `${prev.display}.` };
    });
  };

  const setOperation = (op: Operation) => {
    setState((prev) => {
      let next = prev;
      if (prev.display === "Cannot divide by zero" || prev.display === "Out of range") {
        next = initialState;
      }
      next = flushPending(next);
      const value =
        next.display === "Cannot divide by zero" || next.display === "Out of range"
          ? 0
          : Number.parseFloat(next.display.replace(",", ""));
      return {
        display: next.display,
        stored: Number.isFinite(value) ? value : 0,
        pendingOp: op,
        fresh: true,
      };
    });
  };

  const equals = () => {
    setState((prev) => {
      if (prev.pendingOp === null || prev.stored === null) {
        return prev;
      }
      const current = Number.parseFloat(prev.display.replace(",", ""));
      const result = applyOperation(prev.stored, current, prev.pendingOp);
      return {
        display: formatResult(result),
        stored: null,
        pendingOp: null,
        fresh: true,
      };
    });
  };

  const clearAll = () => setState(initialState);

  const backspace = () => {
    setState((prev) => {
      if (prev.fresh) {
        return prev;
      }
      if (
        prev.display === "Cannot divide by zero" ||
        prev.display === "Out of range"
      ) {
        return initialState;
      }
      if (prev.display.length <= 1) {
        return { ...prev, display: "0", fresh: false };
      }
      return {
        ...prev,
        display: prev.display.slice(0, -1),
      };
    });
  };

  const handlePadPress = (
    role: (typeof padDefinition)[number]["role"],
    value?: string
  ) => {
    if (role === "digit" && value) {
      appendDigit(value);
      return;
    }
    if (role === "decimal") {
      appendDecimal();
      return;
    }
    if (role === "op" && value && isOperation(value)) {
      setOperation(value);
      return;
    }
    if (role === "equals") {
      equals();
      return;
    }
    if (role === "clear") {
      clearAll();
      return;
    }
    if (role === "back") {
      backspace();
    }
  };

  const subtitle = useMemo(() => {
    if (state.stored !== null && state.pendingOp !== null && state.fresh) {
      return `${formatResult(state.stored)} ${state.pendingOp}`;
    }
    if (state.stored !== null && state.pendingOp !== null && !state.fresh) {
      return `${formatResult(state.stored)} ${state.pendingOp} …`;
    }
    return "Basic arithmetic (+ − × ÷)";
  }, [state.fresh, state.pendingOp, state.stored]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-sm"
    >
      <Card
        className={cn(
          "border-white/25 bg-white/85 shadow-[0_35px_80px_-35px_rgba(15,23,42,0.55)] backdrop-blur-xl ring-white/35",
          "dark:border-white/10 dark:bg-neutral-950/70 dark:ring-white/10"
        )}
      >
        <CardHeader className="gap-3 border-b border-white/35 pb-4 dark:border-white/10">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300">
                <CalculatorIcon className="size-4" aria-hidden />
                Neon Abacus
              </span>
              <p className="text-muted-foreground text-xs leading-snug">
                Tap keys below. Supports decimals, chaining operations, and
                divide-by-zero safeguards.
              </p>
            </div>
          </div>
          <div
            className={cn(
              "relative overflow-hidden rounded-2xl border border-white/50 bg-gradient-to-br from-white/90 via-white/40 to-white/70 p-4 shadow-inner",
              "dark:border-white/10 dark:from-neutral-900/95 dark:via-neutral-950/85 dark:to-neutral-900"
            )}
          >
            <p className="text-muted-foreground line-clamp-2 min-h-8 text-[11px] font-medium uppercase tracking-[0.16em] sm:text-xs">
              {subtitle}
            </p>
            <AnimatePresence mode="wait">
              <motion.p
                key={state.display}
                initial={{ opacity: 0.4, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.4, y: -6 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "mt-2 text-right font-mono text-4xl tracking-tight break-all sm:text-5xl",
                  state.display.startsWith("Cannot") ||
                    state.display.startsWith("Out")
                    ? "text-rose-600 dark:text-rose-400"
                    : "text-neutral-950 dark:text-white"
                )}
                aria-live="polite"
              >
                {state.display}
              </motion.p>
            </AnimatePresence>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {padDefinition.map((key, index) => (
              <motion.div
                key={`${key.label}-${index}`}
                className={cn(
                  key.colSpan === 2 && "col-span-2",
                  key.role === "equals" && "row-span-2"
                )}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  delay: index * 0.02,
                  ease: "easeOut",
                }}
              >
                <Button
                  type="button"
                  variant={
                    key.role === "equals"
                      ? "default"
                      : key.role === "op"
                        ? "secondary"
                        : "outline"
                  }
                  size="lg"
                  className={cn(
                    "h-14 w-full rounded-2xl text-lg font-semibold shadow-sm sm:h-16 sm:text-xl",
                    key.role === "equals" &&
                      "bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 text-white hover:brightness-110 dark:text-white",
                    key.role === "digit" &&
                      "border-transparent bg-white/90 text-neutral-950 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/15",
                    key.role === "back" &&
                      "border-transparent bg-muted/80 hover:bg-muted",
                    key.className,
                    key.colSpan === 2 && "w-full justify-center px-8"
                  )}
                  onClick={() => handlePadPress(key.role, key.value)}
                  aria-label={
                    key.role === "back"
                      ? "Delete last digit"
                      : key.label ||
                        key.value ||
                        "Calculator control"
                  }
                >
                  {key.role === "back" ? (
                    <Delete className="mx-auto size-5" aria-hidden />
                  ) : (
                    key.label
                  )}
                </Button>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function isOperation(value: string): value is Operation {
  return value === "+" || value === "-" || value === "*" || value === "/";
}
