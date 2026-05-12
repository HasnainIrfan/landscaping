"use client";

export interface CalculatorState {
  display: string;
  accumulator: number | null;
  pendingOperator: "+" | "-" | "*" | "/" | null;
  awaitingOperand: boolean;
  hasError: boolean;
}

export type CalculatorAction =
  | { type: "DIGIT"; digit: string }
  | { type: "DOT" }
  | { type: "OPERATOR"; operator: "+" | "-" | "*" | "/" }
  | { type: "EQUALS" }
  | { type: "CLEAR" }
  | { type: "DELETE" };

const MAX_DIGITS = 12;

const formatForDisplay = (value: number): string => {
  if (!Number.isFinite(value)) {
    return "Cannot divide by zero";
  }
  const s = String(value);
  if (s.replace(/[-.]/g, "").length > MAX_DIGITS) {
    return value.toPrecision(MAX_DIGITS);
  }
  if (s.includes("e") || s.includes("E")) {
    return value.toPrecision(6);
  }
  return s;
};

const operate = (
  left: number,
  right: number,
  operator: NonNullable<CalculatorState["pendingOperator"]>,
): number => {
  switch (operator) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
      return left * right;
    case "/":
      return right === 0 ? Number.NaN : left / right;
    default:
      return right;
  }
};

export const initialCalculatorState: CalculatorState = {
  display: "0",
  accumulator: null,
  pendingOperator: null,
  awaitingOperand: false,
  hasError: false,
};

export const calculatorReducer = (
  state: CalculatorState,
  action: CalculatorAction,
): CalculatorState => {
  if (state.hasError && action.type !== "CLEAR") {
    return state;
  }

  switch (action.type) {
    case "CLEAR":
      return initialCalculatorState;

    case "DIGIT": {
      const { digit } = action;
      if (state.awaitingOperand) {
        const next = digit === "0" ? "0" : digit.replace(/^0+/, "") || "0";
        return {
          ...state,
          display: next.length > MAX_DIGITS ? next.slice(0, MAX_DIGITS) : next,
          awaitingOperand: false,
          hasError: false,
        };
      }
      let next: string;
      if (state.display === "0" && digit !== "0") {
        next = digit;
      } else if (state.display === "0" && digit === "0") {
        return state;
      } else {
        next = state.display + digit;
      }
      const intPart = next.split(".")[0] ?? "";
      if (intPart.replace(/-/g, "").length > MAX_DIGITS) {
        return state;
      }
      return { ...state, display: next, hasError: false };
    }

    case "DOT": {
      if (state.awaitingOperand) {
        return {
          ...state,
          display: "0.",
          awaitingOperand: false,
          hasError: false,
        };
      }
      if (state.display.includes(".")) {
        return state;
      }
      return { ...state, display: `${state.display}.`, hasError: false };
    }

    case "OPERATOR": {
      const { operator } = action;
      if (state.awaitingOperand) {
        return { ...state, pendingOperator: operator };
      }
      const inputValue = Number.parseFloat(state.display);
      if (Number.isNaN(inputValue)) {
        return { ...state, hasError: true };
      }
      if (state.accumulator === null) {
        return {
          ...state,
          accumulator: inputValue,
          pendingOperator: operator,
          awaitingOperand: true,
        };
      }
      if (state.pendingOperator === null) {
        return {
          ...state,
          accumulator: inputValue,
          pendingOperator: operator,
          awaitingOperand: true,
        };
      }
      const result = operate(state.accumulator, inputValue, state.pendingOperator);
      const nextDisplay = formatForDisplay(result);
      if (nextDisplay === "Cannot divide by zero") {
        return {
          ...state,
          display: nextDisplay,
          hasError: true,
          pendingOperator: operator,
          awaitingOperand: true,
        };
      }
      return {
        ...state,
        accumulator: result,
        display: nextDisplay,
        pendingOperator: operator,
        awaitingOperand: true,
      };
    }

    case "EQUALS": {
      if (state.pendingOperator === null || state.accumulator === null) {
        return state;
      }
      if (state.awaitingOperand) {
        return state;
      }
      const inputValue = Number.parseFloat(state.display);
      if (Number.isNaN(inputValue)) {
        return { ...state, hasError: true };
      }
      const result = operate(state.accumulator, inputValue, state.pendingOperator);
      const nextDisplay = formatForDisplay(result);
      const hasDivError = nextDisplay === "Cannot divide by zero";
      return {
        ...initialCalculatorState,
        display: nextDisplay,
        hasError: hasDivError,
        awaitingOperand: true,
      };
    }

    case "DELETE": {
      if (state.awaitingOperand) {
        return state;
      }
      if (state.display.length <= 1 || state.display === "0") {
        return { ...state, display: "0" };
      }
      return { ...state, display: state.display.slice(0, -1) };
    }

    default:
      return state;
  }
};
