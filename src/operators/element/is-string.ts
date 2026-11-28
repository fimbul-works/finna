import { isBool, isStr } from "@fimbul-works/hvat";
import type { FilterPredicate, OperatorFactory } from "../../types.js";

/** Creates a string check; false requests the inverse. */
export const createIsStringPredicate: OperatorFactory = (expected) => {
  if (!isBool(expected)) throw new TypeError("$isString requires a boolean argument");
  return ((actual: any) => isStr(actual) === expected) as FilterPredicate;
};
