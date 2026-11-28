// أنواع البيانات العامة فقط؛ لا مفاتيح إجابة أو حلول مضمنة في مكونات العميل.
import { normalizeDigits } from "@/lib/numbers";
export type PracticeKind =
  | "quad-fields" | "sets" | "digit-choice" | "twins" | "number-line" | "digit-value" | "planet"
  | "int-warmup" | "int-game" | "int-context" | "int-calc-ab" | "int-calc-c" | "int-match" | "int-lines" | "int-reasoning"
  | "muldiv-warmup" | "muldiv-signs" | "muldiv-calc-a" | "muldiv-calc-b" | "muldiv-calc-c" | "muldiv-fill" | "muldiv-understand"
  | "rat-warmup" | "rat-represent" | "rat-decimal" | "rat-line" | "rat-compare" | "rat-order-asc" | "rat-order-desc"
  | "op-sci-write" | "op-sci-compare" | "op-frac-addsub" | "op-frac-muldiv" | "op-choice" | "op-sign"
  | "cp-read" | "cp-quadrant" | "cp-signs" | "cp-plot"
  | "alg-warmup" | "alg-envelopes" | "alg-like-terms" | "alg-simplify" | "alg-word" | "alg-coeffs" | "alg-triangle" | "alg-reducible"
  | "eq-check" | "eq-warmup" | "eq-boxes-addsub" | "eq-boxes-muldiv" | "eq-mental" | "eq-axc"
  | "pg-unit-launch" | "pg-identify" | "pg-sym-proof" | "pg-check-props" | "pg-center-g" | "pg-coord"
  | "area-cutpaste" | "area-units" | "area-heights" | "area-worked" | "area-ratios" | "area-train"
  | "pl-warmup" | "pl-angle-types" | "pl-transversal" | "pl-angle-a" | "pl-train-1" | "pl-train-2" | "pl-train-3";
export type PracticeField = { key: string; label: string; type: "choice" | "integer" | "signed-integer"; choices?: string[]; max?: number };
export type PracticeView = {
  title: string;
  instruction: string;
  kind: PracticeKind;
  fields: PracticeField[];
  number?: string;
  focusDigit?: string;
};
export type LearningSolution = {
  steps: { title: string; text: string; formula?: string }[];
  final: string;
  point?: number;
};
export type PracticeFeedback = {
  correct: boolean;
  fields: { key: string; label: string; correct: boolean; message: string }[];
};
export type PracticeEntry = {
  key: string;
  version: string;
  view: PracticeView;
  hintCount: number;
  state: {
    response: Record<string, string>;
    attempts: number;
    solved: boolean;
    hints: string[];
    solutionViewed: boolean;
    feedback: PracticeFeedback | null;
  };
  solution?: LearningSolution;
};

export function latinDigits(value: string) {
  return normalizeDigits(value);
}
