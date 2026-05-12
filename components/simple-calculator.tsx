"use client";

import { useCallback, useState, type ReactNode } from "react";
import {
  Delete,
  Divide,
  Equal,
  Minus,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Operator = "+" | "-" | "*" | "/";

interface CalculatorState {
  display: string;
  stored: number | null;
  op: Operator | null;
  waitingForOperand: boolean;
}

const INITIAL: CalculatorState = {
  display: "0",
  stored: null,
  op: null,
  waitingForOperand: false,
};

const compute = (left: number, right: number, op: Operator): number => {
  switch (op) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
      return left * right;
    case "/":
      if (right === 0) return Number.NaN;
      return left / right;
    default:
      return right;
  }
};

const formatNumber = (value: number): string => {
  if (!Number.isFinite(value)) return "Error";
  const rounded = Math.round(value * 1e12) / 1e12;
  let text = String(rounded);
  if (text.includes("e")) text = rounded.toPrecision(12).replace(/\.?0+$/, "");
  return text;
};

const motionButtonProps = {
  whileTap: { scale: 0.94 },
  transition: { type: "spring" as const, stiffness: 520, damping: 28 },
};

const DigitButton = ({
  digit,
  onPress,
  className,
}: {
  digit: string;
  onPress: (d: string) => void;
  className?: string;
}) => (
  <motion.div {...motionButtonProps} className="min-h-[3rem] sm:min-h-[3.25rem]">
    <Button
      type="button"
      variant="secondary"
      size="lg"
      className={cn(
        "h-full min-h-[3rem] w-full rounded-xl text-lg font-semibold shadow-sm sm:min-h-[3.25rem]",
        className
      )}
      onClick={() => onPress(digit)}
    >
      {digit}
    </Button>
  </motion.div>
);

const OpButton = ({
  label,
  onPress,
  children,
  className,
}: {
  label?: string;
  onPress: () => void;
  children?: ReactNode;
  className?: string;
}) => (
  <motion.div {...motionButtonProps} className="min-h-[3rem] sm:min-h-[3.25rem]">
    <Button
      type="button"
      variant="default"
      size="lg"
      className={cn(
        "h-full min-h-[3rem] w-full rounded-xl text-lg font-semibold shadow-md sm:min-h-[3.25rem]",
        className
      )}
      onClick={onPress}
      aria-label={label}
    >
      {children}
    </Button>
  </motion.div>
);

const ToolButton = ({
  label,
  onPress,
  children,
  className,
}: {
  label: string;
  onPress: () => void;
  children: ReactNode;
  className?: string;
}) => (
  <motion.div {...motionButtonProps} className="min-h-[3rem] sm:min-h-[3.25rem]">
    <Button
      type="button"
      variant="outline"
      size="lg"
      className={cn(
        "h-full min-h-[3rem] w-full rounded-xl text-lg font-medium sm:min-h-[3.25rem]",
        className
      )}
      onClick={onPress}
      aria-label={label}
    >
      {children}
    </Button>
  </motion.div>
);

const useCalculator = () => {
  const [state, setState] = useState<CalculatorState>(INITIAL);

  const resetAll = useCallback(() => setState(INITIAL), []);

  const appendDigit = useCallback((digit: string) => {
    setState((prev) => {
      if (prev.display === "Error") {
        return { ...INITIAL, display: digit === "." ? "0." : digit };
      }
      if (prev.waitingForOperand) {
        return {
          ...prev,
          display: digit === "." ? "0." : digit,
          waitingForOperand: false,
        };
      }
      if (digit === ".") {
        if (prev.display.includes(".")) return prev;
        return { ...prev, display: `${prev.display}.` };
      }
      if (prev.display === "0") return { ...prev, display: digit };
      if (prev.display === "-0") return { ...prev, display: `-${digit}` };
      return { ...prev, display: prev.display + digit };
    });
  }, []);

  const backspace = useCallback(() => {
    setState((prev) => {
      if (prev.display === "Error") return INITIAL;
      if (prev.waitingForOperand) return prev;
      if (prev.display.length <= 1 || prev.display === "-")
        return { ...prev, display: "0" };
      const next = prev.display.slice(0, -1);
      return { ...prev, display: next === "-" || next === "" ? "0" : next };
    });
  }, []);

  const toggleSign = useCallback(() => {
    setState((prev) => {
      if (prev.display === "Error" || prev.display === "0") return prev;
      if (prev.display.startsWith("-"))
        return { ...prev, display: prev.display.slice(1) || "0" };
      return { ...prev, display: `-${prev.display}` };
    });
  }, []);

  const inputOperator = useCallback((nextOp: Operator) => {
    setState((prev) => {
      if (prev.display === "Error") return prev;
      const current = parseFloat(prev.display);
      if (Number.isNaN(current)) return prev;

      if (prev.stored === null) {
        return {
          ...prev,
          stored: current,
          op: nextOp,
          waitingForOperand: true,
        };
      }
      if (prev.op && !prev.waitingForOperand) {
        const result = compute(prev.stored, current, prev.op);
        if (Number.isNaN(result)) {
          return { ...INITIAL, display: "Error" };
        }
        return {
          ...prev,
          stored: result,
          display: formatNumber(result),
          op: nextOp,
          waitingForOperand: true,
        };
      }
      return {
        ...prev,
        op: nextOp,
        waitingForOperand: true,
      };
    });
  }, []);

  const inputEquals = useCallback(() => {
    setState((prev) => {
      if (prev.display === "Error") return prev;
      if (prev.op === null || prev.stored === null) return prev;
      if (prev.waitingForOperand) return prev;
      const current = parseFloat(prev.display);
      const result = compute(prev.stored, current, prev.op);
      if (Number.isNaN(result)) {
        return { ...INITIAL, display: "Error" };
      }
      return {
        ...INITIAL,
        display: formatNumber(result),
        waitingForOperand: true,
      };
    });
  }, []);

  return {
    state,
    resetAll,
    appendDigit,
    backspace,
    toggleSign,
    inputOperator,
    inputEquals,
  };
};

export const SimpleCalculator = () => {
  const {
    state,
    resetAll,
    appendDigit,
    backspace,
    toggleSign,
    inputOperator,
    inputEquals,
  } = useCalculator();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md"
    >
      <Card
        className={cn(
          "overflow-hidden border-white/20 bg-white/70 shadow-2xl backdrop-blur-xl",
          "dark:border-white/10 dark:bg-zinc-900/75"
        )}
      >
        <CardHeader className="space-y-2 pb-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Simple calculator
            </p>
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-medium text-primary">
              Add · subtract · multiply · divide
            </span>
          </div>
          <div
            className={cn(
              "relative min-h-[5rem] overflow-hidden rounded-2xl border border-border/40",
              "bg-gradient-to-br from-violet-500/15 via-fuchsia-500/10 to-cyan-500/15",
              "px-4 py-3 text-right shadow-inner dark:from-violet-500/20 dark:via-fuchsia-500/15 dark:to-cyan-500/20"
            )}
          >
            <p className="text-[11px] text-muted-foreground">
              {state.op && state.stored !== null
                ? `${formatNumber(state.stored)} ${state.op}`
                : "Enter numbers and choose an operation."}
            </p>
            <div className="mt-1 font-mono text-3xl font-semibold tracking-tight text-foreground tabular-nums sm:text-4xl">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={state.display}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(2px)" }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="inline-block break-all"
                >
                  {state.display}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <motion.div
            className="grid grid-cols-4 gap-2 sm:gap-2.5"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.03 } },
            }}
          >
            {[
              { key: "ac", node: (
                <ToolButton label="All clear" onPress={resetAll}>
                  <span className="flex items-center justify-center gap-1.5">
                    <RotateCcw className="size-4" aria-hidden />
                    AC
                  </span>
                </ToolButton>
              ) },
              { key: "sign", node: (
                <ToolButton label="Toggle sign" onPress={toggleSign}>
                  ±
                </ToolButton>
              ) },
              { key: "bs", node: (
                <ToolButton label="Backspace" onPress={backspace}>
                  <Delete className="mx-auto size-5" aria-hidden />
                </ToolButton>
              ) },
              { key: "div", node: (
                <OpButton label="Divide" onPress={() => inputOperator("/")}>
                  <Divide className="mx-auto size-5" aria-hidden />
                </OpButton>
              ) },
            ].map(({ key, node }) => (
              <motion.div
                key={key}
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                {node}
              </motion.div>
            ))}
          </motion.div>

          <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
            {(["7", "8", "9"] as const).map((d) => (
              <DigitButton key={d} digit={d} onPress={appendDigit} />
            ))}
            <OpButton label="Multiply" onPress={() => inputOperator("*")}>
              <X className="mx-auto size-5" aria-hidden />
            </OpButton>

            {(["4", "5", "6"] as const).map((d) => (
              <DigitButton key={d} digit={d} onPress={appendDigit} />
            ))}
            <OpButton label="Subtract" onPress={() => inputOperator("-")}>
              <Minus className="mx-auto size-5" aria-hidden />
            </OpButton>

            {(["1", "2", "3"] as const).map((d) => (
              <DigitButton key={d} digit={d} onPress={appendDigit} />
            ))}
            <OpButton label="Add" onPress={() => inputOperator("+")}>
              <Plus className="mx-auto size-5" aria-hidden />
            </OpButton>

            <div className="col-span-2">
              <DigitButton
                digit="0"
                onPress={appendDigit}
                className="text-lg"
              />
            </div>
            <DigitButton digit="." onPress={appendDigit} />
            <OpButton
              label="Equals"
              onPress={inputEquals}
              className="bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white hover:from-violet-500 hover:to-fuchsia-500 dark:from-violet-500 dark:to-fuchsia-500"
            >
              <Equal className="mx-auto size-5" aria-hidden />
            </OpButton>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
