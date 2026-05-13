import { useReducer } from "react";

import { INITIAL_CALCULATOR_STATE, reduceCalculator } from "@/lib/calculator-logic";

export const useCalculator = () =>
  useReducer(reduceCalculator, INITIAL_CALCULATOR_STATE);
