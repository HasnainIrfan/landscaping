"use client";

import { useCallback, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Calculator as CalculatorIcon, Delete } from "lucide-react";

const formatDisplay = (raw: string): string => {
  if (raw === "" || raw === "-") {
    return raw;
  }

  const isNegative = raw.startsWith("-");
  const unsigned = isNegative ? raw.slice(1) : raw;
  const [whole, frac] = unsigned.split(".");

  const withGrouping = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  const formatted = frac !== undefined ? `${withGrouping}.${frac}` : withGrouping;

  return isNegative ? `−${formatted}` : formatted;
};

const Calculator = () => {
  const [display, setDisplay] = useState("0");
  const [storedValue, setStoredValue] = useState<number | null>(null);
  const [pendingOperator, setPendingOperator] = useState<string | null>(null);
  const [freshEntry, setFreshEntry] = useState(true);

  const formattedDisplay = useMemo(() => formatDisplay(display), [display]);

  const applyOperator = useCallback((left: number, right: number, operator: string) => {
    switch (operator) {
      case "+":
        return left + right;
      case "−":
        return left - right;
      case "×":
        return left * right;
      case "÷":
        return right === 0 ? NaN : left / right;
      default:
        return right;
    }
  }, []);

  const normalizeNumberString = (value: number): string => {
    if (Number.isNaN(value) || !Number.isFinite(value)) {
      return "Error";
    }

    if (Object.is(value, -0)) {
      return "0";
    }

    if (Number.isInteger(value)) {
      return String(value);
    }

    return String(Number.parseFloat(value.toPrecision(12)));
  };

  const runOperation = useCallback(
    (left: number, right: number, operator: string) => {
      const result = applyOperator(left, right, operator);
      return normalizeNumberString(result);
    },
    [applyOperator]
  );

  const handleOperator = (nextOperator: string) => {
    if (display === "Error") {
      return;
    }

    const inputValue = parseFloat(display);

    if (Number.isNaN(inputValue)) {
      return;
    }

    if (storedValue === null) {
      setStoredValue(inputValue);
    } else if (pendingOperator !== null && !freshEntry) {
      const nextDisplay = runOperation(storedValue, inputValue, pendingOperator);

      if (nextDisplay === "Error") {
        setDisplay("Error");
        setStoredValue(null);
        setPendingOperator(null);
        setFreshEntry(true);
        return;
      }

      const nextStored = parseFloat(nextDisplay);

      setDisplay(nextDisplay);
      setStoredValue(nextStored);
    }

    setPendingOperator(nextOperator);
    setFreshEntry(true);
  };

  const handleEquals = () => {
    if (display === "Error" || storedValue === null || pendingOperator === null) {
      return;
    }

    const inputValue = parseFloat(display);

    if (Number.isNaN(inputValue)) {
      return;
    }

    const nextDisplay = runOperation(storedValue, inputValue, pendingOperator);

    if (nextDisplay === "Error") {
      setDisplay("Error");
      setStoredValue(null);
      setPendingOperator(null);
      setFreshEntry(true);
      return;
    }

    setDisplay(nextDisplay);
    setStoredValue(null);
    setPendingOperator(null);
    setFreshEntry(true);
  };

  const inputDigit = (digit: string) => {
    if (display === "Error") {
      setDisplay(digit);
      setStoredValue(null);
      setPendingOperator(null);
      setFreshEntry(false);
      return;
    }

    if (freshEntry) {
      setDisplay(digit);
      setFreshEntry(false);
      return;
    }

    if (display === "0" && digit !== "0") {
      setDisplay(digit);
      return;
    }

    if (display === "0" && digit === "0") {
      return;
    }

    if (display.replace("-", "").replace(".", "").length >= 12) {
      return;
    }

    setDisplay((prev) => prev + digit);
  };

  const inputDecimal = () => {
    if (display === "Error") {
      setDisplay("0.");
      setStoredValue(null);
      setPendingOperator(null);
      setFreshEntry(false);
      return;
    }

    if (freshEntry) {
      setDisplay("0.");
      setFreshEntry(false);
      return;
    }

    if (!display.includes(".")) {
      setDisplay((prev) => `${prev}.`);
    }
  };

  const toggleSign = () => {
    if (display === "Error" || display === "0") {
      return;
    }

    if (display.startsWith("-")) {
      setDisplay((prev) => prev.slice(1));
    } else {
      setDisplay((prev) => `-${prev}`);
    }
  };

  const handlePercent = () => {
    if (display === "Error") {
      return;
    }

    const value = parseFloat(display);

    if (Number.isNaN(value)) {
      return;
    }

    const result = value / 100;

    setDisplay(normalizeNumberString(result));
    setFreshEntry(true);
  };

  const handleClear = () => {
    setDisplay("0");
    setStoredValue(null);
    setPendingOperator(null);
    setFreshEntry(true);
  };

  const handleBackspace = () => {
    if (display === "Error" || freshEntry) {
      return;
    }

    if (display.length <= 1 || (display.startsWith("-") && display.length === 2)) {
      setDisplay("0");
      setFreshEntry(true);
      return;
    }

    setDisplay((prev) => prev.slice(0, -1));
  };

  const digitRows: string[][] = [
    ["7", "8", "9"],
    ["4", "5", "6"],
    ["1", "2", "3"],
  ];

  const hasError = display === "Error";

  return (
    <motion.div
      className="w-full max-w-md"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
    >
      <Card
        className={cn(
          "relative overflow-hidden border-white/20 bg-white/75 shadow-2xl shadow-violet-500/15 ring-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/70 dark:ring-white/10"
        )}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_10%_0%,rgba(139,92,246,0.25),transparent_55%),radial-gradient(90%_60%_at_100%_0%,rgba(6,182,212,0.18),transparent_50%)] dark:bg-[radial-gradient(120%_80%_at_10%_0%,rgba(167,139,250,0.2),transparent_55%),radial-gradient(90%_60%_at_100%_0%,rgba(34,211,238,0.14),transparent_50%)]" />
        <CardHeader className="relative z-10 space-y-1 border-b border-white/20 pb-4 dark:border-white/10">
          <div className="flex items-center gap-2 text-muted-foreground">
            <CalculatorIcon className="size-4" aria-hidden />
            <span className="text-xs font-medium tracking-wide uppercase">
              Simple calculator
            </span>
          </div>
          <motion.div
            layout
            className="rounded-lg bg-black/[0.04] px-3 py-4 dark:bg-white/[0.06]"
          >
            <div className="text-right font-mono text-xs text-muted-foreground tabular-nums">
              Add, subtract, multiply, divide — tap keys below.
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={formattedDisplay}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0.35, scale: 0.985, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.985, y: -2 }}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className={cn(
                  "mt-2 min-h-[3rem] text-right text-3xl font-semibold tracking-tight text-foreground tabular-nums sm:text-4xl",
                  hasError && "text-destructive"
                )}
              >
                {formattedDisplay}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </CardHeader>
        <CardContent className="relative z-10 space-y-3 pt-2">
          <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
            <Button
              type="button"
              variant="secondary"
              className="h-12 text-xs font-semibold sm:h-14"
              onClick={handleClear}
            >
              Clear
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="icon-lg"
              className="h-12 sm:h-14"
              onClick={handleBackspace}
              aria-label="Backspace"
            >
              <Delete className="size-4" />
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="h-12 text-sm font-semibold sm:h-14"
              onClick={toggleSign}
            >
              ±
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="h-12 text-sm font-semibold sm:h-14"
              onClick={handlePercent}
            >
              %
            </Button>

            <Button
              type="button"
              variant="outline"
              className="h-12 text-lg font-semibold sm:h-14"
              onClick={() => handleOperator("÷")}
            >
              ÷
            </Button>
            {digitRows[0].map((digit) => (
              <Button
                key={digit}
                type="button"
                variant="outline"
                className="h-12 text-lg font-semibold sm:h-14"
                onClick={() => inputDigit(digit)}
              >
                {digit}
              </Button>
            ))}

            <Button
              type="button"
              variant="outline"
              className="h-12 text-lg font-semibold sm:h-14"
              onClick={() => handleOperator("×")}
            >
              ×
            </Button>
            {digitRows[1].map((digit) => (
              <Button
                key={digit}
                type="button"
                variant="outline"
                className="h-12 text-lg font-semibold sm:h-14"
                onClick={() => inputDigit(digit)}
              >
                {digit}
              </Button>
            ))}

            <Button
              type="button"
              variant="outline"
              className="h-12 text-lg font-semibold sm:h-14"
              onClick={() => handleOperator("−")}
            >
              −
            </Button>
            {digitRows[2].map((digit) => (
              <Button
                key={digit}
                type="button"
                variant="outline"
                className="h-12 text-lg font-semibold sm:h-14"
                onClick={() => inputDigit(digit)}
              >
                {digit}
              </Button>
            ))}

            <Button
              type="button"
              variant="outline"
              className="h-12 text-lg font-semibold sm:h-14"
              onClick={() => handleOperator("+")}
            >
              +
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-12 text-lg font-semibold sm:h-14"
              onClick={() => inputDigit("0")}
            >
              0
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-12 text-lg font-semibold sm:h-14"
              onClick={inputDecimal}
            >
              .
            </Button>
            <Button
              type="button"
              className="h-12 bg-gradient-to-r from-violet-500 to-cyan-500 text-lg font-semibold text-white shadow-lg shadow-violet-500/25 hover:from-violet-600 hover:to-cyan-600 sm:h-14"
              onClick={handleEquals}
            >
              =
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export { Calculator };
