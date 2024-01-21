import {
  TargetEnum,
  EventVisibilityEnum,
  NoticeInterface,
  EventInterface,
  EventTypeEnum,
  SMSInterface,
} from "interfaces";
import * as yup from "yup";
import moment from "moment";
import { useMemo } from "react";

export const NoticeFormikValues = {
  initialValues: (values?: NoticeInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      title: values?.title || "",
      ...(values?.description ? { description: values?.description } : {}),
      date: values?.date || "",
      visibility: values?.visibility || EventVisibilityEnum.OPEN,
      target: values?.target || TargetEnum.ALL,
      year_id: values?.year_id || "",
      thumbnail: values?.thumbnail || "",
      grade_id: values?.grade_id || "",
      section_id: values?.section_id || "",
    };
  },
  validationSchema: yup.object().shape({
    title: yup.string().required("Title is required"),
    date: yup.string().required("Date is required"),
    description: yup.string(),
  }),
};

export const SMSFormikValues = {
  initialValues: (values?: SMSInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      message: values?.message || "",
      date: values?.date || moment().format("YYYY-MM-DD"), // static
      target: values?.target || TargetEnum.ALL,
      ...(values?.grade_id ? { grade_id: values?.grade_id } : {}),
      ...(values?.section_id ? { section_id: values?.section_id } : {}),
      delay: 2, // static
      invitees: values?.invitees || [],
    };
  },
  validationSchema: yup.object().shape({
    message: yup.string().required("Message is required"),
    grade_id: yup.string().when("target", ([target], schema) => {
      if (target === TargetEnum.STUDENTS)
        return schema.required("Grade field is required");
      return schema;
    }),
    section_id: yup.string().when("target", ([target], schema) => {
      if (target === TargetEnum.STUDENTS)
        return schema.required("Section field is required");
      return schema;
    }),
  }),
};

export const getValidPhoneNumbersHandler = (numbers: string) => {
  let nums = numbers?.split(",") || [];
  // filter valid number;
  nums = nums.filter((num) => /^\d{10}$/.test(num?.trim()));
  // filter duplicate number;
  nums = [...new Set(nums)];
  return nums;
};
