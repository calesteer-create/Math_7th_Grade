import quadrilateral13 from "@/content/assessments/special-parallelograms.json";
import quadrilateral12 from "@/content/assessments/parallelogram-tests.json";
import centralSymmetryAssessment from "@/content/assessments/central-symmetry.json";
import pointImageAssessment from "@/content/assessments/point-image.json";
import centerAxisAssessment from "@/content/assessments/center-axis.json";
import proportionAssessment from "@/content/assessments/proportion.json";
import percentAssessment from "@/content/assessments/percent.json";
import measurementUnitsAssessment from "@/content/assessments/measurement-units.json";
import mapScaleAssessment from "@/content/assessments/map-scale.json";
import rateMotionAssessment from "@/content/assessments/rate-motion.json";
import naturalNumbersAssessment from "@/content/assessments/natural-numbers.json";
import integersAddSubAssessment from "@/content/assessments/integers-add-sub.json";
import integersMulDivAssessment from "@/content/assessments/integers-mul-div.json";
import rationalNumbersAssessment from "@/content/assessments/rational-numbers.json";
import operationsRationalAssessment from "@/content/assessments/operations-rational.json";
import coordinatePlaneAssessment from "@/content/assessments/coordinate-plane.json";
import algebraicExpressionsAssessment from "@/content/assessments/algebraic-expressions.json";
import solvingEquationsAssessment from "@/content/assessments/solving-equations.json";
import parallelogramSymmetryAssessment from "@/content/assessments/parallelogram-symmetry.json";
import parallelogramAreaAssessment from "@/content/assessments/parallelogram-area.json";
import parallelLinesTransversalAssessment from "@/content/assessments/parallel-lines-transversal.json";

// فهرس بنوك الاختبارات مفهرسة بمسار الـRef المعلن في السجل. الوحدة صغيرة
// (بيانات فقط) ليستطيع مكوّن العميل إيجاد بنك الدرس دون سحب محتوى الدروس معه.
export const ASSESSMENT_INDEX: Record<string, unknown> = {
  "assessments/natural-numbers.json": naturalNumbersAssessment,
  "assessments/integers-add-sub.json": integersAddSubAssessment,
  "assessments/integers-mul-div.json": integersMulDivAssessment,
  "assessments/rational-numbers.json": rationalNumbersAssessment,
  "assessments/operations-rational.json": operationsRationalAssessment,
  "assessments/coordinate-plane.json": coordinatePlaneAssessment,
  "assessments/algebraic-expressions.json": algebraicExpressionsAssessment,
  "assessments/solving-equations.json": solvingEquationsAssessment,
  "assessments/parallelogram-symmetry.json": parallelogramSymmetryAssessment,
  "assessments/parallelogram-area.json": parallelogramAreaAssessment,
  "assessments/parallel-lines-transversal.json": parallelLinesTransversalAssessment,
  "assessments/parallelogram-tests.json": quadrilateral12,
  "assessments/special-parallelograms.json": quadrilateral13,
  "assessments/central-symmetry.json": centralSymmetryAssessment,
  "assessments/point-image.json": pointImageAssessment,
  "assessments/center-axis.json": centerAxisAssessment,
  "assessments/proportion.json": proportionAssessment,
  "assessments/percent.json": percentAssessment,
  "assessments/measurement-units.json": measurementUnitsAssessment,
  "assessments/map-scale.json": mapScaleAssessment,
  "assessments/rate-motion.json": rateMotionAssessment,
};
