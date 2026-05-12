import {
  type CalculatorAction,
  type CalculatorState,
  type Operation,
} from "@/types/calculator-types";

const DISPLAY_MAX = 14;

const initialState = (): CalculatorState => ({
  display: "0",
  previous: null,
  operation: null,
  overwrite: false,
  isError: false,
});

const toDisplayString = (value: number): string => {
  if (!Number.isFinite(value)) {
    return "Math error";
  }
  const rounded = Number.parseFloat(value.toPrecision(DISPLAY_MAX));
  const text = String(rounded);
  return text.length > DISPLAY_MAX ? rounded.toExponential(6) : text;
};

const parseDisplay = (display: string): number => {
  if (display === "Math error") {
    return Number.NaN;
  }
  return Number.parseFloat(display);
};

const applyOperation = (a: number, b: number, op: Operation): number => {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? Number.NaN : a / b;
    default:
      return b;
  }
};

const withError = (state: CalculatorState): CalculatorState => ({
  ...state,
  display: "Math error",
  previous: null,
  operation: null,
  overwrite: true,
  isError: true,
});

export const getInitialCalculatorState = (): CalculatorState => initialState();

export const reduceCalculator = (
  state: CalculatorState,
  action: CalculatorAction,
): CalculatorState => {
  if (state.isError && action.type !== "CLEAR_ALL") {
    return state;
  }

  switch (action.type) {
    case "CLEAR_ALL":
      return initialState();

    case "BACKSPACE": {
      if (state.overwrite) {
        return state;
      }
      if (state.display.length <= 1) {
        return { ...state, display: "0" };
      }
      const next = state.display.slice(0, -1);
      return { ...state, display: next === "" || next === "-" ? "0" : next };
    }

    case "TOGGLE_SIGN": {
      if (state.display === "0" || state.display === "Math error") {
        return state;
      }
      if (state.display.startsWith("-")) {
        return { ...state, display: state.display.slice(1) };
      }
      return { ...state, display: `-${state.display}` };
    }

    case "PERCENT": {
      const value = parseDisplay(state.display);
      if (Number.isNaN(value)) {
        return withError(state);
      }
      return {
        ...state,
        display: toDisplayString(value / 100),
        overwrite: true,
      };
    }

    case "DECIMAL": {
      if (state.overwrite) {
        return { ...state, display: "0.", overwrite: false };
      }
      if (state.display.includes(".")) {
        return state;
      }
      return { ...state, display: `${state.display}.` };
    }

    case "DIGIT": {
      const { digit } = action;
      if (state.overwrite) {
        return {
          ...state,
          display: digit === "0" ? "0" : digit,
          overwrite: false,
        };
      }
      if (state.display === "0" && digit !== "0") {
        return { ...state, display: digit };
      }
      if (state.display === "0" && digit === "0") {
        return state;
      }
      if (state.display.replace(/[.-]/g, "").length >= DISPLAY_MAX) {
        return state;
      }
      return { ...state, display: `${state.display}${digit}` };
    }

    case "OPERATION": {
      const current = parseDisplay(state.display);
      if (Number.isNaN(current)) {
        return withError(state);
      }

      if (
        state.previous !== null &&
        state.operation !== null &&
        !state.overwrite
      ) {
        const result = applyOperation(
          state.previous,
          current,
          state.operation,
        );
        if (Number.isNaN(result)) {
          return withError(state);
        }
        return {
          ...state,
          display: toDisplayString(result),
          previous: result,
          operation: action.op,
          overwrite: true,
        };
      }

      return {
        ...state,
        previous: current,
        operation: action.op,
        overwrite: true,
      };
    }

    case "EQUALS": {
      if (state.previous === null || state.operation === null) {
        return state;
      }
      const current = parseDisplay(state.display);
      if (Number.isNaN(current)) {
        return withError(state);
      }
      const result = applyOperation(
        state.previous,
        current,
        state.operation,
      );
      if (Number.isNaN(result)) {
        return withError(state);
      }
      return {
        ...state,
        display: toDisplayString(result),
        previous: null,
        operation: null,
        overwrite: true,
      };
    }

    default:
      return state;
  }
};
