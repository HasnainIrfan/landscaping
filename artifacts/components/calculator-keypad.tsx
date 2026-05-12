"use client";

import { motion } from "framer-motion";
import { Delete, Equal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type CalculatorAction } from "@/lib/calculator-engine";

export interface CalculatorKeypadProps {
  dispatch: (action: CalculatorAction) => void;
  isLocked: boolean;
}

const keys = [
  { label: "AC", action: { type: "CLEAR" } as const, variant: "destructive" as const },
  { label: "DEL", action: { type: "DELETE" } as const, variant: "outline" as const, icon: Delete },
  { label: "÷", action: { type: "OPERATOR", operator: "/" as const }, variant: "accent" as const },
  { label: "×", action: { type: "OPERATOR", operator: "*" as const }, variant: "accent" as const },
  { label: "7", action: { type: "DIGIT", digit: "7" }, variant: "secondary" as const },
  { label: "8", action: { type: "DIGIT", digit: "8" }, variant: "secondary" as const },
  { label: "9", action: { type: "DIGIT", digit: "9" }, variant: "secondary" as const },
  { label: "−", action: { type: "OPERATOR", operator: "-" as const }, variant: "accent" as const },
  { label: "4", action: { type: "DIGIT", digit: "4" }, variant: "secondary" as const },
  { label: "5", action: { type: "DIGIT", digit: "5" }, variant: "secondary" as const },
  { label: "6", action: { type: "DIGIT", digit: "6" }, variant: "secondary" as const },
  { label: "+", action: { type: "OPERATOR", operator: "+" as const }, variant: "accent" as const },
  { label: "1", action: { type: "DIGIT", digit: "1" }, variant: "secondary" as const },
  { label: "2", action: { type: "DIGIT", digit: "2" }, variant: "secondary" as const },
  { label: "3", action: { type: "DIGIT", digit: "3" }, variant: "secondary" as const },
  {
    label: "=",
    action: { type: "EQUALS" } as const,
    variant: "default" as const,
    icon: Equal,
  },
  { label: "0", action: { type: "DIGIT", digit: "0" }, variant: "secondary" as const, wide: true },
  { label: ".", action: { type: "DOT" }, variant: "secondary" as const },
] as const;

export const CalculatorKeypad = ({ dispatch, isLocked }: CalculatorKeypadProps) => {
  return (
    <div
      className="grid grid-cols-4 gap-2 sm:gap-3"
      role="group"
      aria-label="Calculator keypad"
    >
      {keys.map((key, index) => {
        const disabled =
          isLocked &&
          key.action.type !== "CLEAR" &&
          key.action.type !== "DELETE";

        const Icon = "icon" in key ? key.icon : undefined;
        const wide = "wide" in key && key.wide;

        return (
          <motion.div
            key={`${key.label}-${index}`}
            className={cn(wide && "col-span-2")}
            whileTap={{ scale: disabled ? 1 : 0.96 }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
          >
            <Button
              type="button"
              variant={key.variant}
              size="lg"
              disabled={disabled}
              className={cn(
                "h-12 w-full text-base sm:h-14 sm:text-lg",
                wide && "w-full",
              )}
              onClick={() => {
                dispatch(key.action as CalculatorAction);
              }}
              aria-label={
                key.label === "×"
                  ? "Multiply"
                  : key.label === "÷"
                    ? "Divide"
                    : key.label === "−"
                      ? "Subtract"
                      : key.label === "AC"
                        ? "Clear all"
                        : key.label === "DEL"
                          ? "Delete last digit"
                          : key.label
              }
            >
              {Icon ? <Icon className="size-5" aria-hidden /> : key.label}
            </Button>
          </motion.div>
        );
      })}
    </div>
  );
};
