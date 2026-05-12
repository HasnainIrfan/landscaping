export type OperatorSymbol = "+" | "-" | "×" | "÷";

export interface CalculatorState {
  display: string;
  accumulator: number | null;
  pendingOp: OperatorSymbol | null;
  overwrite: boolean;
  awaitingOperand: boolean;
}

export type CalculatorAction =
  | { type: "DIGIT"; value: string }
  | { type: "DECIMAL" }
  | { type: "OPERATOR"; operator: OperatorSymbol }
  | { type: "EQUALS" }
  | { type: "CLEAR" }
  | { type: "BACKSPACE" }
  | { type: "TOGGLE_SIGN" };

const MAX_DIGITS = 14;

export const INITIAL_CALC_STATE: CalculatorState = {
  display: "0",
  accumulator: null,
  pendingOp: null,
  overwrite: true,
  awaitingOperand: false,
};

const isDisplayError = (display: string): boolean => display === "Error";

export const normalizeNumberString = (value: number): string => {
  if (!Number.isFinite(value)) {
    return "Error";
  }

  let text = Number.parseFloat(value.toPrecision(MAX_DIGITS)).toString();
  if (text.length > MAX_DIGITS) {
    text = Number.parseFloat(value.toExponential(MAX_DIGITS)).toString();
  }

  return text;
};

export const parseOperand = (display: string): number => {
  if (isDisplayError(display)) {
    return Number.NaN;
  }

  return Number.parseFloat(display);
};

export const applyPendingOperation = (
  accumulator: number,
  operand: number,
  op: OperatorSymbol
): number => {
  switch (op) {
    case "+":
      return accumulator + operand;
    case "-":
      return accumulator - operand;
    case "×":
      return accumulator * operand;
    case "÷":
      return operand === 0 ? Number.NaN : accumulator / operand;
    default:
      return operand;
  }
};

const countSignificantDigits = (text: string): number =>
  text.replace(/[-.]/g, "").length;

const errorState = (): CalculatorState => ({
  display: "Error",
  accumulator: null,
  pendingOp: null,
  overwrite: true,
  awaitingOperand: false,
});

export const calculatorReducer = (
  state: CalculatorState,
  action: CalculatorAction
): CalculatorState => {
  if (state.display === "Error" && action.type !== "CLEAR") {
    return state;
  }

  switch (action.type) {
    case "CLEAR": {
      return INITIAL_CALC_STATE;
    }

    case "DIGIT": {
      const digit = action.value;
      if (!/^[0-9]$/.test(digit)) {
        return state;
      }

      if (
        !state.awaitingOperand &&
        !state.overwrite &&
        countSignificantDigits(state.display) >= MAX_DIGITS
      ) {
        return state;
      }

      if (state.awaitingOperand) {
        const nextDisplay = digit === "0" ? "0" : digit;
        return {
          ...state,
          display: nextDisplay,
          overwrite: false,
          awaitingOperand: false,
        };
      }

      if (state.overwrite) {
        const nextDisplay = digit === "0" ? "0" : digit;
        return {
          ...state,
          display: nextDisplay,
          overwrite: false,
          awaitingOperand: false,
        };
      }

      if (state.display === "0" && digit !== "0") {
        return {
          ...state,
          display: digit,
          overwrite: false,
          awaitingOperand: false,
        };
      }

      if (state.display === "0" && digit === "0") {
        return state;
      }

      const nextDisplay = `${state.display}${digit}`;
      return {
        ...state,
        display: nextDisplay,
        overwrite: false,
        awaitingOperand: false,
      };
    }

    case "DECIMAL": {
      if (state.awaitingOperand) {
        return {
          ...state,
          display: "0.",
          overwrite: false,
          awaitingOperand: false,
        };
      }

      if (state.overwrite) {
        return {
          ...state,
          display: "0.",
          overwrite: false,
          awaitingOperand: false,
        };
      }

      if (state.display.includes(".")) {
        return state;
      }

      return {
        ...state,
        display: `${state.display}.`,
        awaitingOperand: false,
      };
    }

    case "OPERATOR": {
      const operator = action.operator;

      if (state.accumulator === null) {
        const value = parseOperand(state.display);
        if (!Number.isFinite(value)) {
          return errorState();
        }

        const normalized = normalizeNumberString(value);
        if (normalized === "Error") {
          return errorState();
        }

        return {
          ...state,
          display: normalized,
          accumulator: Number.parseFloat(normalized),
          pendingOp: operator,
          overwrite: true,
          awaitingOperand: true,
        };
      }

      if (state.awaitingOperand) {
        return { ...state, pendingOp: operator };
      }

      const rightValue = parseOperand(state.display);
      if (!Number.isFinite(rightValue)) {
        return errorState();
      }

      const merged = normalizeNumberString(
        applyPendingOperation(state.accumulator, rightValue, state.pendingOp!)
      );

      if (merged === "Error") {
        return errorState();
      }

      const nextAccumulator = Number.parseFloat(merged);
      return {
        ...state,
        display: merged,
        accumulator: Number.isFinite(nextAccumulator) ? nextAccumulator : null,
        pendingOp: operator,
        overwrite: true,
        awaitingOperand: true,
      };
    }

    case "EQUALS": {
      if (
        state.accumulator === null ||
        state.pendingOp === null ||
        state.awaitingOperand
      ) {
        return state;
      }

      const rhs = parseOperand(state.display);
      if (!Number.isFinite(rhs)) {
        return errorState();
      }

      const merged = normalizeNumberString(
        applyPendingOperation(state.accumulator, rhs, state.pendingOp)
      );

      if (merged === "Error") {
        return errorState();
      }

      return {
        ...state,
        display: merged,
        accumulator: null,
        pendingOp: null,
        overwrite: true,
        awaitingOperand: false,
      };
    }

    case "BACKSPACE": {
      if (state.awaitingOperand || state.overwrite) {
        return state;
      }

      let nextDisplay = state.display.slice(0, -1);

      if (nextDisplay === "" || nextDisplay === "-") {
        nextDisplay = "0";
      }

      return { ...state, display: nextDisplay };
    }

    case "TOGGLE_SIGN": {
      const value = parseOperand(state.display);
      if (!Number.isFinite(value)) {
        return errorState();
      }

      const toggled = normalizeNumberString(-1 * value);
      if (toggled === "Error") {
        return errorState();
      }

      return {
        ...state,
        display: toggled,
      };
    }

    default: {
      return state;
    }
  }
};
