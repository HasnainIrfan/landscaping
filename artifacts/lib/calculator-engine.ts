export type Operator = "+" | "-" | "×" | "÷";

export const applyOperation = (
  left: number,
  right: number,
  operator: Operator
): number => {
  switch (operator) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "×":
      return left * right;
    case "÷":
      if (right === 0) {
        return Number.NaN;
      }
      return left / right;
    default:
      return right;
  }
};

export const parseDisplayValue = (display: string): number => {
  if (display === "" || display === ".") {
    return 0;
  }
  return Number.parseFloat(display);
};

export const appendDigit = (current: string, digit: string): string => {
  if (digit === "." && current.includes(".")) {
    return current;
  }
  if (digit === "." && current === "") {
    return "0.";
  }
  if (current === "0" && digit !== ".") {
    return digit;
  }
  const next = current + digit;
  if (next.replace(".", "").length > 12) {
    return current;
  }
  return next;
};

export const formatResult = (value: number): string => {
  if (Number.isNaN(value)) {
    return "Not a number";
  }
  if (!Number.isFinite(value)) {
    return "Overflow";
  }
  const rounded = Math.round(value * 1e12) / 1e12;
  const str = String(rounded);
  if (str.length > 14) {
    return rounded.toExponential(6);
  }
  return str;
};
