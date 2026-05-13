"use client";

import { motion } from "framer-motion";
import {
  Asterisk as AsteriskIcon,
  Delete as DeleteIcon,
  Divide as DivideIcon,
  Equal as EqualIcon,
  Minus as MinusIcon,
  Percent as PercentIcon,
  Plus as PlusIcon,
  RotateCcw as RotateCcwIcon,
} from "lucide-react";
import type { JSX } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PendingOperation, ReduceInputPayload } from "@/lib/calculator-logic";

interface CalculatorKeypadProps {
  isLocked: boolean;
  onAct: (payload: ReduceInputPayload) => void;
}

const keypadContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.018, delayChildren: 0.04 },
  },
};

const keySpring = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export function CalculatorKeypad({
  isLocked,
  onAct,
}: CalculatorKeypadProps): JSX.Element {
  const press = (payload: ReduceInputPayload) => {
    if (isLocked && payload.type !== "clear") return;
    onAct(payload);
  };

  const numberStyle =
    "h-14 border-border/65 bg-secondary/82 text-secondary-foreground shadow-sm hover:bg-secondary dark:border-white/15 dark:bg-zinc-800/70";

  const actionStyle =
    "h-14 border-transparent bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-white shadow-lg shadow-purple-700/38 hover:brightness-105";

  const tertiaryStyle =
    "h-14 border-transparent bg-muted/75 text-muted-foreground hover:bg-muted dark:bg-white/15 dark:text-zinc-200";

  return (
    <motion.div
      variants={keypadContainer}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-4 gap-3"
    >
      <motion.span className="block w-full" variants={keySpring}>
        <Button
          variant="outline"
          type="button"
          size="lg"
          aria-label="All clear — reset every calculation"
          className={cn("w-full", tertiaryStyle)}
          onClick={() => press({ type: "clear" })}
        >
          <RotateCcwIcon className="size-5" aria-hidden />
        </Button>
      </motion.span>

      <motion.span className="block w-full" variants={keySpring}>
        <Button
          variant="outline"
          type="button"
          size="lg"
          aria-label="Toggle plus or minus sign"
          className={cn("w-full", tertiaryStyle)}
          onClick={() => press({ type: "toggle-sign" })}
        >
          <span aria-hidden className="text-xl font-semibold leading-none tracking-tighter">
            ±
          </span>
        </Button>
      </motion.span>

      <motion.span className="block w-full" variants={keySpring}>
        <Button
          variant="outline"
          type="button"
          size="lg"
          aria-label="Convert to percent — divides by one hundred"
          className={cn("w-full", tertiaryStyle)}
          onClick={() => press({ type: "percent" })}
        >
          <PercentIcon className="size-5" aria-hidden />
        </Button>
      </motion.span>

      <motion.span className="block w-full" variants={keySpring}>
        <Button
          variant="outline"
          type="button"
          size="lg"
          aria-label="Division"
          className={cn("w-full", actionStyle)}
          onClick={() =>
            press({ type: "operator", operator: "÷" satisfies PendingOperation })
          }
        >
          <DivideIcon className="size-5 drop-shadow-lg" aria-hidden />
        </Button>
      </motion.span>

      {(["7", "8", "9"] as const).map((digit) => (
        <motion.span className="block w-full" variants={keySpring} key={`row-a-${digit}`}>
          <Button
            variant="outline"
            type="button"
            size="lg"
            aria-label={`Digit ${digit}`}
            className={cn(
              "w-full text-xl font-semibold tracking-tight",
              numberStyle,
            )}
            onClick={() => press({ type: "digit", value: digit })}
          >
            {digit}
          </Button>
        </motion.span>
      ))}

      <motion.span className="block w-full" variants={keySpring}>
        <Button
          variant="outline"
          type="button"
          size="lg"
          aria-label="Multiplication"
          className={cn("w-full", actionStyle)}
          onClick={() =>
            press({ type: "operator", operator: "×" satisfies PendingOperation })
          }
        >
          <AsteriskIcon className="size-5 drop-shadow-lg" aria-hidden />
        </Button>
      </motion.span>

      {(["4", "5", "6"] as const).map((digit) => (
        <motion.span className="block w-full" variants={keySpring} key={`row-b-${digit}`}>
          <Button
            variant="outline"
            type="button"
            size="lg"
            aria-label={`Digit ${digit}`}
            className={cn(
              "w-full text-xl font-semibold tracking-tight",
              numberStyle,
            )}
            onClick={() => press({ type: "digit", value: digit })}
          >
            {digit}
          </Button>
        </motion.span>
      ))}

      <motion.span className="block w-full" variants={keySpring}>
        <Button
          variant="outline"
          type="button"
          size="lg"
          aria-label="Subtraction"
          className={cn("w-full", actionStyle)}
          onClick={() =>
            press({ type: "operator", operator: "-" satisfies PendingOperation })
          }
        >
          <MinusIcon className="size-5 drop-shadow-lg" aria-hidden />
        </Button>
      </motion.span>

      {(["1", "2", "3"] as const).map((digit) => (
        <motion.span className="block w-full" variants={keySpring} key={`row-c-${digit}`}>
          <Button
            variant="outline"
            type="button"
            size="lg"
            aria-label={`Digit ${digit}`}
            className={cn(
              "w-full text-xl font-semibold tracking-tight",
              numberStyle,
            )}
            onClick={() => press({ type: "digit", value: digit })}
          >
            {digit}
          </Button>
        </motion.span>
      ))}

      <motion.span className="block w-full" variants={keySpring}>
        <Button
          variant="outline"
          type="button"
          size="lg"
          aria-label="Addition"
          className={cn("w-full", actionStyle)}
          onClick={() =>
            press({ type: "operator", operator: "+" satisfies PendingOperation })
          }
        >
          <PlusIcon className="size-5 drop-shadow-lg" aria-hidden />
        </Button>
      </motion.span>

      <motion.span className="col-span-2 block w-full" variants={keySpring}>
        <Button
          variant="outline"
          type="button"
          size="lg"
          aria-label="Digit zero"
          className={cn(
            "w-full text-xl font-semibold tracking-tight",
            numberStyle,
          )}
          onClick={() => press({ type: "digit", value: "0" })}
        >
          0
        </Button>
      </motion.span>

      <motion.span className="block w-full" variants={keySpring}>
        <Button
          variant="outline"
          type="button"
          size="lg"
          aria-label="Decimal separator"
          className={cn(
            "w-full text-xl font-semibold tracking-tight",
            numberStyle,
          )}
          onClick={() => press({ type: "dot" })}
        >
          .
        </Button>
      </motion.span>

      <motion.span className="block w-full" variants={keySpring}>
        <Button
          variant="outline"
          type="button"
          size="lg"
          aria-label="Backspace previous digit"
          className={cn("w-full", tertiaryStyle)}
          onClick={() => press({ type: "backspace" })}
        >
          <DeleteIcon className="size-5" aria-hidden />
        </Button>
      </motion.span>

      <motion.span className="col-span-4 block w-full" variants={keySpring}>
        <motion.div whileTap={{ scale: 0.985 }} transition={{ duration: 0.12 }}>
          <Button
            variant="outline"
            type="button"
            size="lg"
            aria-label="Equals — finalize the queued operation"
            className={cn(
              "h-14 w-full border-transparent bg-gradient-to-br from-sky-500 via-emerald-500 to-lime-400 text-[1rem] font-semibold text-emerald-950 shadow-xl shadow-teal-600/40 hover:brightness-105 dark:text-emerald-950",
            )}
            onClick={() => press({ type: "equals" })}
          >
            <EqualIcon className="size-5" aria-hidden />
            <span className="tracking-wide">Reveal total</span>
          </Button>
        </motion.div>
      </motion.span>
    </motion.div>
  );
}
