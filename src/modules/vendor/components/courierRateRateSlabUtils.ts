import { ICourierRateCharge } from "interfaces";
import { CourierRateFormik } from "../helpers";

type FieldFeedbackType = "overlap" | "gap" | "invalid";
type FieldPosition = "min" | "max";
type FieldStatus = "warning" | "error";

export type RateSlabFieldFeedback = {
  type: FieldFeedbackType;
  status: FieldStatus;
  message: string;
};

type RateSlabRowFeedback = Partial<Record<FieldPosition, RateSlabFieldFeedback>>;

export const OVERLAP_WARNING_MESSAGE = "Weight range overlaps with another slab";
export const GAP_WARNING_MESSAGE = "Weight range has a gap with adjacent slab";
export const INVALID_RANGE_MESSAGE = "Max KG must be greater than or equal to Min KG";

const feedbackPriority: Record<FieldFeedbackType, number> = {
  invalid: 3,
  overlap: 2,
  gap: 1,
};

const toNumericWeight = (value?: number | string | null) => {
  if (value === "" || value === null || value === undefined) return null;
  const numericValue = Number(value);
  return Number.isFinite(numericValue) ? numericValue : null;
};

const assignFieldFeedback = (
  feedbackMap: Record<number, RateSlabRowFeedback>,
  rowIndex: number,
  position: FieldPosition,
  nextFeedback: RateSlabFieldFeedback
) => {
  const currentFeedback = feedbackMap[rowIndex]?.[position];

  if (
    currentFeedback &&
    feedbackPriority[currentFeedback.type] >= feedbackPriority[nextFeedback.type]
  ) {
    return;
  }

  feedbackMap[rowIndex] = {
    ...(feedbackMap[rowIndex] || {}),
    [position]: nextFeedback,
  };
};

export const buildInsertedRateSlab = (rate?: ICourierRateCharge) => {
  const copiedRate = CourierRateFormik.rateValues(rate);
  return {
    ...copiedRate,
    minKG: rate?.maxKG,
    maxKG: undefined,
  };
};

export const getRateSlabFieldFeedback = (rateSlab: ICourierRateCharge[] = []) => {
  const feedbackMap: Record<number, RateSlabRowFeedback> = {};

  rateSlab.forEach((rate, index) => {
    const min = toNumericWeight(rate?.minKG);
    const max = toNumericWeight(rate?.maxKG);

    if (min === null || max === null) return;

    if (min > max) {
      assignFieldFeedback(feedbackMap, index, "max", {
        type: "invalid",
        status: "error",
        message: INVALID_RANGE_MESSAGE,
      });
    }
  });

  rateSlab.forEach((currentRate, index) => {
    const nextRate = rateSlab[index + 1];
    if (!nextRate) return;

    const currentMax = toNumericWeight(currentRate?.maxKG);
    const nextMin = toNumericWeight(nextRate?.minKG);

    if (currentMax === null || nextMin === null) return;

    if (nextMin < currentMax) {
      assignFieldFeedback(feedbackMap, index, "max", {
        type: "overlap",
        status: "warning",
        message: OVERLAP_WARNING_MESSAGE,
      });
      assignFieldFeedback(feedbackMap, index + 1, "min", {
        type: "overlap",
        status: "warning",
        message: OVERLAP_WARNING_MESSAGE,
      });
      return;
    }

    if (nextMin > currentMax) {
      assignFieldFeedback(feedbackMap, index, "max", {
        type: "gap",
        status: "warning",
        message: GAP_WARNING_MESSAGE,
      });
      assignFieldFeedback(feedbackMap, index + 1, "min", {
        type: "gap",
        status: "warning",
        message: GAP_WARNING_MESSAGE,
      });
    }
  });

  return feedbackMap;
};

export const hasRateSlabBlockingErrors = (rateSlab: ICourierRateCharge[] = []) => {
  const feedbackMap = getRateSlabFieldFeedback(rateSlab);

  return Object.values(feedbackMap).some((rowFeedback) =>
    Object.values(rowFeedback).some((fieldFeedback) => fieldFeedback?.status === "error")
  );
};
