export type PendingOperation = "+" | "-" | "×" | "÷";

export interface CalculatorState {
  display: string;
  expressionHead: string;
  accumulator: number | null;
  pendingOp: PendingOperation | null;
  freshOperand: boolean;
  error: boolean;
}

export const INITIAL_CALCULATOR_STATE: CalculatorState = {
  display: "0",
  expressionHead: "",
  accumulator: null,
  pendingOp: null,
  freshOperand: true,
  error: false,
};

const MAX_CHARS = 16;

export const OPERATOR_LABEL: Record<PendingOperation, string> = {
  "+": "+",
  "-": "−",
  "×": "×",
  "÷": "÷",
};

export const clampInputLength = (value: string): string => {
  if (value.length <= MAX_CHARS) return value;
  return value.slice(0, MAX_CHARS);
};

const appendDigit = (
  previous: string,
  digit: string,
  startsFreshOperand: boolean
): string => {
  if (startsFreshOperand) {
    return digit === "." ? "0." : clampInputLength(digit);
  }

  if (digit === "." && previous.includes(".")) return previous;
  if (previous === "-" && digit === ".") return "-0.";
  if (previous === "-" && digit !== ".") return clampInputLength(`-${digit}`);
  if (previous === "0" && digit !== ".") return clampInputLength(digit);

  return clampInputLength(previous + digit);
};

const applyPending = (
  left: number,
  right: number,
  operation: PendingOperation
): number | "divide-by-zero" => {
  switch (operation) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "×":
      return left * right;
    case "÷":
      if (right === 0) return "divide-by-zero";
      return left / right;
    default:
      return left;
  }
};

const toDisplayNumber = (n: number): string => {
  if (!Number.isFinite(n)) return "Error";

  const raw = Number.isInteger(n)
    ? String(n)
    : String(Number.parseFloat(n.toPrecision(12)));

  return clampInputLength(raw);
};

export interface ReduceInputPayload {
  type:
    | "digit"
    | "dot"
    | "toggle-sign"
    | "percent"
    | "backspace"
    | "clear"
    | "operator"
    | "equals";
  value?: string;
  operator?: PendingOperation;
}

const formatExpressionHeadNumber = (value: number): string =>
  sliceLongExpressionHead(toDisplayNumber(value));

export const reduceCalculator = (
  state: CalculatorState,
  payload: ReduceInputPayload
): CalculatorState => {
  if (state.error && payload.type !== "clear") {
    return state;
  }

  if (payload.type === "clear") {
    return { ...INITIAL_CALCULATOR_STATE };
  }

  if (payload.type === "digit" && payload.value) {
    const nextDisplay = appendDigit(
      state.display,
      payload.value,
      state.freshOperand
    );

    if (nextDisplay === state.display && !state.freshOperand) {
      return state;
    }

    const nextExpressionHead =
      state.freshOperand && state.pendingOp && state.accumulator !== null
        ? `${formatExpressionHeadNumber(state.accumulator)} ${OPERATOR_LABEL[state.pendingOp]}`
        : state.expressionHead;

    return {
      ...state,
      display: nextDisplay,
      freshOperand: false,
      expressionHead: nextExpressionHead,
    };
  }

  if (payload.type === "dot") {
    return reduceCalculator(state, { type: "digit", value: "." });
  }

  if (payload.type === "toggle-sign") {
    if (state.display === "0" || state.display === "0." || state.display === "-0.") {
      return state;
    }
    if (state.display.startsWith("-")) {
      return { ...state, display: state.display.slice(1) };
    }
    return { ...state, display: `-${state.display}`, freshOperand: false };
  }

  if (payload.type === "percent") {
    const parsed = Number.parseFloat(state.display);
    if (!Number.isFinite(parsed)) {
      return { ...state, error: true, display: "Error" };
    }

    return {
      ...state,
      display: toDisplayNumber(parsed / 100),
      freshOperand: true,
    };
  }

  if (payload.type === "backspace") {
    if (state.freshOperand) return state;

    if (
      state.display.length <= 1 ||
      (state.display.length === 2 && state.display.startsWith("-"))
    ) {
      return { ...state, display: "0", freshOperand: true };
    }

    return { ...state, display: state.display.slice(0, -1) };
  }

  if (payload.type === "operator" && payload.operator) {
    const parsed = Number.parseFloat(state.display);
    if (!Number.isFinite(parsed)) {
      return { ...state, error: true, display: "Error" };
    }

    if (
      state.pendingOp === null ||
      state.accumulator === null ||
      state.freshOperand
    ) {
      const expressionHeadSource = `${toDisplayNumber(parsed)} ${OPERATOR_LABEL[payload.operator]}`;

      return {
        ...state,
        accumulator: parsed,
        pendingOp: payload.operator,
        expressionHead: sliceLongExpressionHead(expressionHeadSource),
        freshOperand: true,
      };
    }

    const evalResult = applyPending(state.accumulator, parsed, state.pendingOp);
    if (evalResult === "divide-by-zero") {
      return {
        ...INITIAL_CALCULATOR_STATE,
        error: true,
        display: "Cannot divide by zero",
        freshOperand: true,
      };
    }

    const expressionHeadSource = `${toDisplayNumber(evalResult)} ${OPERATOR_LABEL[payload.operator]}`;

    return {
      ...state,
      accumulator: evalResult,
      pendingOp: payload.operator,
      display: toDisplayNumber(evalResult),
      expressionHead: sliceLongExpressionHead(expressionHeadSource),
      freshOperand: true,
    };
  }

  if (payload.type === "equals") {
    if (
      state.pendingOp === null ||
      state.accumulator === null ||
      state.freshOperand
    ) {
      return state;
    }

    const parsed = Number.parseFloat(state.display);
    if (!Number.isFinite(parsed)) {
      return { ...state, error: true, display: "Error" };
    }

    const evalResult = applyPending(state.accumulator, parsed, state.pendingOp);
    if (evalResult === "divide-by-zero") {
      return {
        ...INITIAL_CALCULATOR_STATE,
        error: true,
        display: "Cannot divide by zero",
        freshOperand: true,
      };
    }

    return {
      accumulator: null,
      pendingOp: null,
      expressionHead: "",
      display: toDisplayNumber(evalResult),
      freshOperand: true,
      error: false,
    };
  }

  return state;
};

function sliceLongExpressionHead(expressionText: string): string {
  if (expressionText.length <= 34) return expressionText;

  const pieces = expressionText.split(" ");

  const operatorToken = pieces.at(-2);
  const trailing = pieces.at(-1);

  if (!operatorToken || !trailing) {
    return `… ${expressionText.slice(-26)}`;
  }

  return `… ${operatorToken} ${trailing}`;
}
