import {
  GradeInterface,
  SelectOptionInterface,
  SubjectInterface,
  YearInterface,
  YearTypeInterface,
} from "../interfaces";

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
export const decodeYearOptionsHandler = (
  years: YearInterface[]
): SelectOptionInterface[] => {
  return years?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};

export const decodeGradeOptionsHandler = (
  grades: GradeInterface[]
): SelectOptionInterface[] => {
  return grades?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};

export const decodeSubjectOptionsHandler = (
  subjects: SubjectInterface[]
): SelectOptionInterface[] => {
  return subjects?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};

