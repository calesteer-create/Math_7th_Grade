import QuadrilateralFigure from "@/components/figures/QuadrilateralFigure";
import { QUAD_FIGURE_KINDS, type QuadFigureKind } from "@/lib/quadrilateral-classification";
import NaturalBookFigure from "@/components/figures/NaturalNumberFigures";
import IntegerBookFigure from "@/components/figures/IntegerFigures";
import IntegersMulDivBookFigure from "@/components/figures/IntegersMulDivFigures";
import RationalBookFigure from "@/components/figures/RationalNumberFigures";
import OperationsBookFigure from "@/components/figures/OperationsFigures";
import CoordinateBookFigure from "@/components/figures/CoordinatePlaneFigures";
import AlgebraBookFigure from "@/components/figures/AlgebraFigures";
import EquationsBookFigure from "@/components/figures/EquationsFigures";
import ParallelogramBookFigure from "@/components/figures/ParallelogramFigures";
import ParallelogramAreaBookFigure from "@/components/figures/ParallelogramAreaFigures";
import ParallelLinesBookFigure from "@/components/figures/ParallelLinesFigures";
import CentralSymmetryFigure from "@/components/figures/CentralSymmetryFigures";
import PointImageFigure from "@/components/figures/PointImageFigures";
import CenterAxisFigure from "@/components/figures/CenterAxisFigures";
import RatioBookFigure from "@/components/figures/RatioFigures";
import type { NaturalFigureKind } from "@/lib/natural-numbers";
import { INTEGER_FIGURE_KINDS, type IntegerFigureKind } from "@/lib/integers";
import { INTEGER_MUL_DIV_FIGURE_KINDS, type IntegersMulDivFigureKind } from "@/lib/integers-mul-div";
import { RATIONAL_FIGURE_KINDS, type RationalFigureKind } from "@/lib/rational-numbers";
import { OPERATIONS_FIGURE_KINDS, type OperationsFigureKind } from "@/lib/operations-rational";
import { COORDINATE_FIGURE_KINDS, type CoordinateFigureKind } from "@/lib/coordinate-plane";
import { ALGEBRA_FIGURE_KINDS, type AlgebraFigureKind } from "@/lib/algebraic-expressions";
import { EQUATIONS_FIGURE_KINDS, type EquationsFigureKind } from "@/lib/solving-equations";
import { PARALLELOGRAM_FIGURE_KINDS, type ParallelogramFigureKind } from "@/lib/parallelogram-symmetry";
import { AREA_FIGURE_KINDS, type AreaFigureKind } from "@/lib/parallelogram-area";
import { PARALLEL_FIGURE_KINDS, type ParallelFigureKind } from "@/lib/parallel-lines-transversal";
import { CENTRAL_FIGURE_KINDS, type CentralFigureKind } from "@/lib/central-symmetry";
import { POINT_FIGURE_KINDS, type PointFigureKind } from "@/lib/point-image";
import { CENTER_AXIS_FIGURE_KINDS, type CenterAxisFigureKind } from "@/lib/center-axis-symmetry";
import { RATIO_FIGURE_KINDS, type RatioFigureKind } from "@/lib/ratio-proportion";

export type BookFigureKind = NaturalFigureKind | IntegerFigureKind | IntegersMulDivFigureKind | RationalFigureKind | OperationsFigureKind | CoordinateFigureKind | AlgebraFigureKind | EquationsFigureKind | ParallelogramFigureKind | AreaFigureKind | ParallelFigureKind | QuadFigureKind | CentralFigureKind | PointFigureKind | CenterAxisFigureKind | RatioFigureKind;

export default function BookFigure({ figure, neutral }: { figure: BookFigureKind; neutral?: boolean }) {
  if ((QUAD_FIGURE_KINDS as readonly string[]).includes(figure)) return <QuadrilateralFigure kind={figure as QuadFigureKind} neutral={neutral}/>;
  if ((PARALLELOGRAM_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <ParallelogramBookFigure kind={figure as ParallelogramFigureKind} />;
  }
  if ((AREA_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <ParallelogramAreaBookFigure kind={figure as AreaFigureKind} />;
  }
  if ((PARALLEL_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <ParallelLinesBookFigure kind={figure as ParallelFigureKind} />;
  }
  if ((CENTRAL_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <CentralSymmetryFigure kind={figure as CentralFigureKind} />;
  }
  if ((POINT_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <PointImageFigure kind={figure as PointFigureKind} />;
  }
  if ((CENTER_AXIS_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <CenterAxisFigure kind={figure as CenterAxisFigureKind} />;
  }
  if ((RATIO_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <RatioBookFigure figure={figure as RatioFigureKind} />;
  }
  if ((ALGEBRA_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <AlgebraBookFigure figure={figure as AlgebraFigureKind} />;
  }
  if ((EQUATIONS_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <EquationsBookFigure figure={figure as EquationsFigureKind} />;
  }
  if ((OPERATIONS_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <OperationsBookFigure figure={figure as OperationsFigureKind} />;
  }
  if ((COORDINATE_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <CoordinateBookFigure figure={figure as CoordinateFigureKind} />;
  }
  if ((RATIONAL_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <RationalBookFigure figure={figure as RationalFigureKind} />;
  }
  if ((INTEGER_MUL_DIV_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <IntegersMulDivBookFigure figure={figure as IntegersMulDivFigureKind} />;
  }
  if ((INTEGER_FIGURE_KINDS as readonly string[]).includes(figure)) {
    return <IntegerBookFigure figure={figure as IntegerFigureKind} />;
  }
  return <NaturalBookFigure figure={figure as NaturalFigureKind} />;
}
