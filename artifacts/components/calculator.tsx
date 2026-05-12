"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Delete, Sigma } from "lucide-react";
import { useCallback, useReducer } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  getInitialCalculatorState,
  reduceCalculator,
} from "@/helpers/calculator-helpers";
import { cn } from "@/lib/utils";
import { type Operation } from "@/types/calculator-types";

const MotionButton = motion.create(Button);

export const Calculator = () => {
  const [state, dispatch] = useReducer(
    reduceCalculator,
    undefined,
    getInitialCalculatorState,
  );

  const onDigit = useCallback((digit: string) => {
    dispatch({ type: "DIGIT", digit });
  }, []);

  const onOperation = useCallback((op: Operation) => {
    dispatch({ type: "OPERATION", op });
  }, []);

  return (
    <Card className="relative w-full max-w-md overflow-hidden border-white/15 bg-gradient-to-b from-zinc-900/90 via-zinc-950/95 to-black/90">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.2),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.12),transparent_50%)]" />
      <CardHeader className="relative z-10 space-y-1">
        <div className="flex items-center gap-2 text-violet-300/90">
          <Sigma className="size-5" aria-hidden />
          <span className="text-xs font-semibold uppercase tracking-[0.2em]">
            Calculator
          </span>
        </div>
        <p className="text-sm text-zinc-400">
          Add, subtract, multiply, and divide with clear entry, all clear, sign
          flip, percent, and a fluid keypad.
        </p>
      </CardHeader>
      <CardContent className="relative z-10 space-y-4">
        <div
          className={cn(
            "rounded-2xl border border-white/10 bg-black/40 px-4 py-5 text-right font-mono shadow-inner backdrop-blur-sm",
            state.isError && "border-rose-500/40 bg-rose-950/30",
          )}
          role="status"
          aria-live="polite"
          aria-label="Result"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={state.display}
              initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className={cn(
                "break-all text-4xl font-semibold tracking-tight text-white sm:text-5xl",
                state.isError && "text-rose-200",
              )}
            >
              {state.display}
            </motion.div>
          </AnimatePresence>
          <p className="mt-2 text-xs text-zinc-500">
            Tap a digit for whole numbers, use the decimal key for fractions,
            then equals when you are ready.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          <MotionButton
            type="button"
            variant="destructive"
            size="icon"
            className="sm:size-14"
            aria-label="All clear"
            onClick={() => dispatch({ type: "CLEAR_ALL" })}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
          >
            AC
          </MotionButton>
          <MotionButton
            type="button"
            variant="muted"
            size="icon"
            className="sm:size-14"
            aria-label="Backspace"
            onClick={() => dispatch({ type: "BACKSPACE" })}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
          >
            <Delete className="size-5" />
          </MotionButton>
          <MotionButton
            type="button"
            variant="muted"
            size="icon"
            className="sm:size-14"
            aria-label="Toggle sign"
            onClick={() => dispatch({ type: "TOGGLE_SIGN" })}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
          >
            ±
          </MotionButton>
          <MotionButton
            type="button"
            variant="accent"
            size="icon"
            className="sm:size-14"
            aria-label="Percent"
            onClick={() => dispatch({ type: "PERCENT" })}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
          >
            %
          </MotionButton>

          {["7", "8", "9"].map((d) => (
            <MotionButton
              key={d}
              type="button"
              variant="outline"
              size="lg"
              className="sm:h-16"
              onClick={() => onDigit(d)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
            >
              {d}
            </MotionButton>
          ))}
          <MotionButton
            type="button"
            variant="default"
            size="lg"
            className="sm:h-16"
            aria-label="Divide"
            onClick={() => onOperation("/")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            ÷
          </MotionButton>

          {["4", "5", "6"].map((d) => (
            <MotionButton
              key={d}
              type="button"
              variant="outline"
              size="lg"
              className="sm:h-16"
              onClick={() => onDigit(d)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
            >
              {d}
            </MotionButton>
          ))}
          <MotionButton
            type="button"
            variant="default"
            size="lg"
            className="sm:h-16"
            aria-label="Multiply"
            onClick={() => onOperation("*")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            ×
          </MotionButton>

          {["1", "2", "3"].map((d) => (
            <MotionButton
              key={d}
              type="button"
              variant="outline"
              size="lg"
              className="sm:h-16"
              onClick={() => onDigit(d)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
            >
              {d}
            </MotionButton>
          ))}
          <MotionButton
            type="button"
            variant="default"
            size="lg"
            className="sm:h-16"
            aria-label="Subtract"
            onClick={() => onOperation("-")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            −
          </MotionButton>

          <MotionButton
            type="button"
            variant="outline"
            size="lg"
            className="sm:h-16"
            onClick={() => onDigit("0")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            0
          </MotionButton>
          <MotionButton
            type="button"
            variant="outline"
            size="lg"
            className="sm:h-16"
            aria-label="Decimal"
            onClick={() => dispatch({ type: "DECIMAL" })}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            .
          </MotionButton>
          <MotionButton
            type="button"
            variant="default"
            size="lg"
            className="sm:h-16 bg-gradient-to-br from-emerald-400 to-teal-600 text-zinc-950 shadow-emerald-500/20 hover:from-emerald-300 hover:to-teal-500"
            aria-label="Equals"
            onClick={() => dispatch({ type: "EQUALS" })}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            =
          </MotionButton>
          <MotionButton
            type="button"
            variant="default"
            size="lg"
            className="sm:h-16"
            aria-label="Add"
            onClick={() => onOperation("+")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            +
          </MotionButton>
        </div>

        <p className="text-center text-[11px] leading-relaxed text-zinc-500">
          Keyboard-free and mobile friendly: long sums stay readable, and All
          Clear resets every layer so you can start a fresh calculation.
        </p>
      </CardContent>
    </Card>
  );
};
