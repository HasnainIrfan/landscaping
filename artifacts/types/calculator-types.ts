export type Operation = "+" | "-" | "*" | "/";

export interface CalculatorState {
  display: string;
  previous: number | null;
  operation: Operation | null;
  overwrite: boolean;
  isError: boolean;
}

export type CalculatorAction =
  | { type: "DIGIT"; digit: string }
  | { type: "DECIMAL" }
  | { type: "OPERATION"; op: Operation }
  | { type: "EQUALS" }
  | { type: "CLEAR_ALL" }
  | { type: "BACKSPACE" }
  | { type: "TOGGLE_SIGN" }
  | { type: "PERCENT" };
