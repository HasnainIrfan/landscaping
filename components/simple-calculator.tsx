"use client";

import { useCallback, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  appendDigit,
  applyOperation,
  formatResult,
  type Operator,
  parseDisplayValue,
} from "@/lib/calculator-engine";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Delete } from "lucide-react";

interface CalcSnapshot {
  display: string;
  stored: number | null;
  operator: Operator | null;
  overwrite: boolean;
}

const initialState = (): CalcSnapshot => ({
  display: "0",
  stored: null,
  operator: null,
  overwrite: false,
});

const MotionButton = motion.create(Button);

export const SimpleCalculator = () => {
  const [snap, setSnap] = useState<CalcSnapshot>(initialState);
  const { display } = snap;

  const commitPending = useCallback(
    (snap: CalcSnapshot, nextDisplay: string): CalcSnapshot => {
      if (snap.stored === null || snap.operator === null) {
        return {
          ...snap,
          display: nextDisplay,
          stored: parseDisplayValue(nextDisplay),
          overwrite: true,
        };
      }
      const right = parseDisplayValue(nextDisplay);
      const result = applyOperation(snap.stored, right, snap.operator);
      return {
        display: formatResult(result),
        stored: null,
        operator: null,
        overwrite: true,
      };
    },
    []
  );

  const handleDigit = (digit: string) => {
    setSnap((prev) => {
      if (prev.display === "Not a number" || prev.display === "Overflow") {
        const fresh = initialState();
        return {
          ...fresh,
          display: digit === "." ? "0." : digit,
          overwrite: false,
        };
      }
      if (prev.overwrite) {
        return {
          ...prev,
          display: digit === "." ? "0." : digit,
          overwrite: false,
        };
      }
      return {
        ...prev,
        display: appendDigit(prev.display, digit),
      };
    });
  };

  const handleOperator = (nextOp: Operator) => {
    setSnap((prev) => {
      if (prev.display === "Not a number" || prev.display === "Overflow") {
        return prev;
      }
      const value = parseDisplayValue(prev.display);
      if (prev.stored !== null && prev.operator !== null && !prev.overwrite) {
        const result = applyOperation(prev.stored, value, prev.operator);
        const formatted = formatResult(result);
        if (formatted === "Not a number" || formatted === "Overflow") {
          return {
            display: formatted,
            stored: null,
            operator: null,
            overwrite: true,
          };
        }
        return {
          display: formatted,
          stored: parseDisplayValue(formatted),
          operator: nextOp,
          overwrite: true,
        };
      }
      return {
        ...prev,
        stored: value,
        operator: nextOp,
        overwrite: true,
      };
    });
  };

  const handleEquals = () => {
    setSnap((prev) => {
      if (prev.operator === null || prev.stored === null) {
        return prev;
      }
      return commitPending(prev, prev.display);
    });
  };

  const handleClear = () => {
    setSnap(initialState());
  };

  const handleBackspace = () => {
    setSnap((prev) => {
      if (prev.overwrite || prev.display.length <= 1) {
        return { ...prev, display: "0", overwrite: false };
      }
      const next = prev.display.slice(0, -1);
      return { ...prev, display: next === "" ? "0" : next };
    });
  };

  const handlePercent = () => {
    setSnap((prev) => {
      if (prev.display === "Not a number" || prev.display === "Overflow") {
        return prev;
      }
      const v = parseDisplayValue(prev.display) / 100;
      return { ...prev, display: formatResult(v), overwrite: true };
    });
  };

  const handleToggleSign = () => {
    setSnap((prev) => {
      if (prev.display === "Not a number" || prev.display === "Overflow") {
        return prev;
      }
      if (prev.display === "0") {
        return prev;
      }
      if (prev.display.startsWith("-")) {
        return { ...prev, display: prev.display.slice(1) };
      }
      return { ...prev, display: `-${prev.display}` };
    });
  };

  type BtnVariant = NonNullable<
    React.ComponentProps<typeof Button>["variant"]
  >;

  const keyClass =
    "h-14 sm:h-16 text-lg sm:text-xl font-semibold shadow-md transition-shadow";

  const renderKey = (
    label: React.ReactNode,
    onClick: () => void,
    variant: BtnVariant = "secondary",
    className?: string
  ) => (
    <MotionButton
      type="button"
      variant={variant}
      className={cn(keyClass, className)}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
    >
      {label}
    </MotionButton>
  );

  return (
    <Card
      className={cn(
        "w-full max-w-md border-0 bg-white/10 text-white shadow-2xl ring-1 ring-white/20 backdrop-blur-xl",
        "dark:bg-black/30 dark:ring-white/10"
      )}
    >
      <CardHeader className="space-y-2 pb-2">
        <div className="flex items-center gap-2 text-violet-100">
          <Calculator aria-hidden className="size-5 shrink-0" />
          <span className="text-sm font-medium tracking-wide">
            Arithmetic calculator
          </span>
        </div>
        <div
          className="flex min-h-[4.5rem] items-end justify-end overflow-hidden rounded-xl bg-black/25 px-4 py-3 font-mono text-4xl leading-none tabular-nums tracking-tight sm:min-h-[5rem] sm:text-5xl"
          aria-live="polite"
        >
          <AnimatePresence mode="popLayout">
            <motion.span
              key={display}
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="block w-full text-right break-all"
            >
              {display}
            </motion.span>
          </AnimatePresence>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 pt-0">
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {renderKey("AC", handleClear, "destructive")}
          {renderKey(
            <span className="flex items-center justify-center gap-1">
              <Delete className="size-5" aria-hidden />
              <span className="sr-only">Backspace</span>
            </span>,
            handleBackspace,
            "outline",
            "border-white/30 bg-white/5 text-white hover:bg-white/15"
          )}
          {renderKey(
            "±",
            handleToggleSign,
            "outline",
            "border-white/30 bg-white/5 text-white hover:bg-white/15"
          )}
          {renderKey(
            "÷",
            () => {
              handleOperator("÷");
            },
            "default",
            "bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white hover:from-fuchsia-400 hover:to-violet-500"
          )}
        </div>
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {renderKey("7", () => {
            handleDigit("7");
          })}
          {renderKey("8", () => {
            handleDigit("8");
          })}
          {renderKey("9", () => {
            handleDigit("9");
          })}
          {renderKey(
            "×",
            () => {
              handleOperator("×");
            },
            "default",
            "bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white hover:from-fuchsia-400 hover:to-violet-500"
          )}
        </div>
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {renderKey("4", () => {
            handleDigit("4");
          })}
          {renderKey("5", () => {
            handleDigit("5");
          })}
          {renderKey("6", () => {
            handleDigit("6");
          })}
          {renderKey(
            "−",
            () => {
              handleOperator("-");
            },
            "default",
            "bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white hover:from-fuchsia-400 hover:to-violet-500"
          )}
        </div>
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {renderKey("1", () => {
            handleDigit("1");
          })}
          {renderKey("2", () => {
            handleDigit("2");
          })}
          {renderKey("3", () => {
            handleDigit("3");
          })}
          {renderKey(
            "+",
            () => {
              handleOperator("+");
            },
            "default",
            "bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white hover:from-fuchsia-400 hover:to-violet-500"
          )}
        </div>
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {renderKey(
            "%",
            handlePercent,
            "outline",
            "border-white/30 bg-white/5 text-white hover:bg-white/15"
          )}
          {renderKey("0", () => {
            handleDigit("0");
          })}
          {renderKey(".", () => {
            handleDigit(".");
          })}
          {renderKey(
            "=",
            handleEquals,
            "default",
            "bg-gradient-to-br from-cyan-400 to-violet-600 text-white hover:from-cyan-300 hover:to-violet-500"
          )}
        </div>
      </CardContent>
    </Card>
  );
};
