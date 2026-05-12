"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useReducer } from "react";

import { CalculatorDisplay } from "@/components/calculator-display";
import { CalculatorKeypad } from "@/components/calculator-keypad";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  calculatorReducer,
  initialCalculatorState,
} from "@/lib/calculator-engine";

export const Calculator = () => {
  const [state, dispatch] = useReducer(
    calculatorReducer,
    initialCalculatorState,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md"
    >
      <Card className="border-white/20 bg-white/70 dark:border-white/10 dark:bg-zinc-900/75">
        <CardHeader className="space-y-1 pb-4">
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-lg shadow-violet-500/30">
              <Sparkles className="size-4" aria-hidden />
            </span>
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                Simple calculator
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">
                Add, subtract, multiply, and divide with a clear, radiant layout.
              </p>
            </div>
          </motion.div>
        </CardHeader>
        <CardContent className="space-y-4 sm:space-y-5">
          <CalculatorDisplay value={state.display} isError={state.hasError} />
          <CalculatorKeypad dispatch={dispatch} isLocked={state.hasError} />
        </CardContent>
      </Card>
    </motion.div>
  );
};
