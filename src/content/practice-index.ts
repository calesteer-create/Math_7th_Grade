import quadrilateral13 from "@/content/practice/special-parallelograms.json";
import quadrilateral12 from "@/content/practice/parallelogram-tests.json";
import centralSymmetryPractice from "@/content/practice/central-symmetry.json";
import pointImagePractice from "@/content/practice/point-image.json";
import centerAxisPractice from "@/content/practice/center-axis.json";
import proportionPractice from "@/content/practice/proportion.json";
import percentPractice from "@/content/practice/percent.json";
import measurementUnitsPractice from "@/content/practice/measurement-units.json";
import mapScalePractice from "@/content/practice/map-scale.json";
import rateMotionPractice from "@/content/practice/rate-motion.json";
import naturalNumbersPractice from "@/content/practice/natural-numbers.json";
import integersAddSubPractice from "@/content/practice/integers-add-sub.json";
import integersMulDivPractice from "@/content/practice/integers-mul-div.json";
import rationalNumbersPractice from "@/content/practice/rational-numbers.json";
import operationsRationalPractice from "@/content/practice/operations-rational.json";
import coordinatePlanePractice from "@/content/practice/coordinate-plane.json";
import algebraicExpressionsPractice from "@/content/practice/algebraic-expressions.json";
import solvingEquationsPractice from "@/content/practice/solving-equations.json";
import parallelogramSymmetryPractice from "@/content/practice/parallelogram-symmetry.json";
import parallelogramAreaPractice from "@/content/practice/parallelogram-area.json";
import parallelLinesTransversalPractice from "@/content/practice/parallel-lines-transversal.json";

// فهرس بنوك التمارين مفهرسة بمسار الـRef المعلن في السجل.
export const PRACTICE_INDEX: Record<string, unknown> = {
  "practice/natural-numbers.json": naturalNumbersPractice,
  "practice/integers-add-sub.json": integersAddSubPractice,
  "practice/integers-mul-div.json": integersMulDivPractice,
  "practice/rational-numbers.json": rationalNumbersPractice,
  "practice/operations-rational.json": operationsRationalPractice,
  "practice/coordinate-plane.json": coordinatePlanePractice,
  "practice/algebraic-expressions.json": algebraicExpressionsPractice,
  "practice/solving-equations.json": solvingEquationsPractice,
  "practice/parallelogram-symmetry.json": parallelogramSymmetryPractice,
  "practice/parallelogram-area.json": parallelogramAreaPractice,
  "practice/parallel-lines-transversal.json": parallelLinesTransversalPractice,
  "practice/parallelogram-tests.json": quadrilateral12,
  "practice/special-parallelograms.json": quadrilateral13,
  "practice/central-symmetry.json": centralSymmetryPractice,
  "practice/point-image.json": pointImagePractice,
  "practice/center-axis.json": centerAxisPractice,
  "practice/proportion.json": proportionPractice,
  "practice/percent.json": percentPractice,
  "practice/measurement-units.json": measurementUnitsPractice,
  "practice/map-scale.json": mapScalePractice,
  "practice/rate-motion.json": rateMotionPractice,
};
