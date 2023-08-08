import { SelectOptionInterface, YearTypeInterface } from "../interfaces";

export const decodeYearTypeOptionsHandler = (
  yearTypes: YearTypeInterface[]
): SelectOptionInterface[] => {
  return yearTypes?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
