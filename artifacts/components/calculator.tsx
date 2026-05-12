"use client";

import type { ComponentPropsWithoutRef, Dispatch, ReactNode } from "react";
import { useReducer } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Asterisk,
  Calculator,
  Divide,
  Equal,
  type LucideIcon,
  Minus,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  calculatorReducer,
  INITIAL_CALC_STATE,
  type CalculatorAction,
  type OperatorSymbol,
} from "@/lib/calculator-logic";
import { cn } from "@/lib/utils";

type GridKeyProps = ComponentPropsWithoutRef<typeof Button> & {
  label: ReactNode;
  delay?: number;
};

const OPERATOR_ICONS: Record<OperatorSymbol, LucideIcon> = {
  "+": Plus,
  "-": Minus,
  "×": Asterisk,
  "÷": Divide,
};

const KEYPAD_TRANSITION = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04, delayChildren: 0.12 },
  },
} as const;

const KEY_SPRING = { type: "spring" as const, stiffness: 420, damping: 28 };

export const GlowCalculator = () => {
  const [state, dispatch] = useReducer(calculatorReducer, INITIAL_CALC_STATE);

  return (
    <Card
      size="sm"
      className={cn(
        "relative w-full max-w-sm overflow-visible border-transparent",
        "bg-white/85 shadow-none ring-black/15 backdrop-blur-xl",
        "dark:bg-zinc-950/70 dark:ring-white/15",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-[inherit] bg-gradient-to-br from-cyan-400/50 via-fuchsia-500/40 to-amber-400/50 opacity-70 blur-sm dark:from-cyan-300/40 dark:via-fuchsia-400/35 dark:to-amber-300/40"
      />
      <CardHeader className="relative z-10 flex flex-col gap-2 border-b border-white/30 pb-4 dark:border-white/10">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground/80">
            <Calculator className="size-4 text-fuchsia-600 dark:text-fuchsia-300" />
            <span>Daily Calculator</span>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-1 rounded-full bg-secondary/60 px-2 py-1 text-[0.72rem] text-muted-foreground sm:text-xs">
            <Sparkles className="size-3.5" />
            <span className="max-w-[10rem] text-left sm:text-balance md:max-w-none">
              Addition, subtraction, multiplication, division
            </span>
          </div>
        </div>
        <div
          className="flex min-h-[4.5rem] items-end justify-end overflow-hidden rounded-lg bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 px-4 py-3 text-right font-mono text-4xl font-semibold tracking-tight text-white shadow-inner dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950"
          role="status"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={state.display}
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={KEY_SPRING}
              className="block w-full truncate"
            >
              {state.display}
            </motion.span>
          </AnimatePresence>
        </div>
      </CardHeader>
      <CardContent className="relative z-10 pt-4">
        <motion.div
          className="grid grid-cols-4 gap-2"
          variants={KEYPAD_TRANSITION}
          initial="hidden"
          animate="visible"
        >
          <GridKey
            ariaLabel="Clear all"
            type="button"
            variant="destructive"
            label="Clear"
            onClick={() => dispatch({ type: "CLEAR" })}
            className="h-14 font-semibold"
          />

          <GridKey
            ariaLabel="Delete last digit"
            type="button"
            variant="outline"
            label={<Trash2 aria-hidden className="size-4" />}
            onClick={() => dispatch({ type: "BACKSPACE" })}
            size="lg"
            className="h-14"
          />

          <GridKey
            ariaLabel="Toggle sign"
            type="button"
            variant="outline"
            label="±"
            onClick={() => dispatch({ type: "TOGGLE_SIGN" })}
            className="h-14"
          />

          <OpKey
            op="÷"
            onClick={() => dispatch({ type: "OPERATOR", operator: "÷" })}
          />

          {[7, 8, 9].map((num) => (
            <DigitKey key={num} value={num} dispatch={dispatch} />
          ))}
          <OpKey
            op="×"
            onClick={() => dispatch({ type: "OPERATOR", operator: "×" })}
          />

          {[4, 5, 6].map((num) => (
            <DigitKey key={num} value={num} dispatch={dispatch} />
          ))}
          <OpKey
            op="-"
            onClick={() => dispatch({ type: "OPERATOR", operator: "-" })}
          />

          {[1, 2, 3].map((num) => (
            <DigitKey key={num} value={num} dispatch={dispatch} />
          ))}
          <OpKey
            op="+"
            onClick={() => dispatch({ type: "OPERATOR", operator: "+" })}
          />

          <GridKey
            className="col-span-2 h-14"
            ariaLabel="Digit zero"
            type="button"
            variant="secondary"
            label="0"
            size="lg"
            onClick={() => dispatch({ type: "DIGIT", value: "0" })}
          />

          <GridKey
            ariaLabel="Decimal point"
            type="button"
            variant="secondary"
            label="."
            className="h-14 text-lg leading-none"
            onClick={() => dispatch({ type: "DECIMAL" })}
          />

          <GridKey
            ariaLabel="Equals"
            type="button"
            variant="outline"
            className={cn(
              "h-14 border-transparent bg-gradient-to-br from-emerald-500 to-cyan-500 font-semibold",
              "text-white shadow-[0_12px_40px_-10px_rgb(56,178,172)] hover:from-emerald-400 hover:to-cyan-400 dark:shadow-[0_16px_50px_-12px_rgb(94,234,212)]",
            )}
            label={<Equal aria-hidden className="size-4" />}
            onClick={() => dispatch({ type: "EQUALS" })}
          />
        </motion.div>
      </CardContent>
    </Card>
  );
};

interface DigitKeyProps {
  value: number;
  dispatch: Dispatch<CalculatorAction>;
}

const DigitKey = ({ value, dispatch }: DigitKeyProps) => (
  <GridKey
    ariaLabel={`Digit ${value}`}
    type="button"
    label={String(value)}
    variant="secondary"
    className="h-14 font-semibold"
    onClick={() =>
      dispatch({
        type: "DIGIT",
        value: String(value),
      })
    }
  />
);

interface OpKeyProps {
  op: OperatorSymbol;
  onClick: () => void;
}

const OpKey = ({ op, onClick }: OpKeyProps) => {
  const Icon = OPERATOR_ICONS[op];

  return (
    <GridKey
      ariaLabel={`Operator ${op}`}
      type="button"
      label={<Icon aria-hidden className="size-4" />}
      variant="outline"
      className="h-14 border-dashed"
      onClick={onClick}
    />
  );
};

const GridKey = ({
  label,
  ariaLabel,
  delay = 0,
  className,
  ...props
}: GridKeyProps & { ariaLabel: string }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 10 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { ...KEY_SPRING, delay },
      },
    }}
  >
    <Button aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <span>{label}</span>
    </Button>
  </motion.div>
);
