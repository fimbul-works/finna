import { isBool, isNum } from "@fimbul-works/hvat";
import type { FilterPredicate, OperatorFactory } from "../../types.js";

/** Creates a number check; false requests the inverse. */
export const createIsNumberPredicate: OperatorFactory = (expected) => {
  if (!isBool(expected)) throw new TypeError("$isNumber requires a boolean argument");
  return ((actual: any) => isNum(actual) === expected) as FilterPredicate;
};
