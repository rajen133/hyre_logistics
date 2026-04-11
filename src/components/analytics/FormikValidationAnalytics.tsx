import { useEffect, useRef } from "react";
import { useFormikContext } from "formik";
import { useHyreAnalytics } from "hooks";

interface IFormikValidationAnalyticsProps {
  formName: string;
  vendorId?: string;
}

function countValidationErrors(value: unknown): number {
  if (!value) return 0;
  if (typeof value === "string") return 1;
  if (Array.isArray(value)) {
    return value.reduce<number>((total, item: unknown) => total + countValidationErrors(item), 0);
  }
  if (typeof value === "object") {
    return Object.values(value as Record<string, unknown>).reduce<number>(
      (total, item) => total + countValidationErrors(item),
      0
    );
  }
  return 0;
}

export default function FormikValidationAnalytics({
  formName,
  vendorId,
}: IFormikValidationAnalyticsProps) {
  const { errors, submitCount } = useFormikContext<unknown>();
  const { trackFormValidationFailed } = useHyreAnalytics();
  const lastTrackedSubmitCountRef = useRef(0);

  useEffect(() => {
    if (submitCount <= lastTrackedSubmitCountRef.current) return;

    lastTrackedSubmitCountRef.current = submitCount;
    const fieldCount = countValidationErrors(errors);

    if (fieldCount > 0) {
      trackFormValidationFailed({
        formName,
        vendorId,
        fieldCount,
      });
    }
  }, [errors, formName, submitCount, trackFormValidationFailed, vendorId]);

  return null;
}
