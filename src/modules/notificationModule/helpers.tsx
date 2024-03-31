import {
  EventVisibilityEnum,
  NoticeInterface,
  NotificationCategoryEnum,
  NotificationInterface,
  SMSInterface,
  TargetEnum,
} from "interfaces";
import * as yup from "yup";
import moment from "moment";
import { GradeGroupFormik } from "utils";

export const NoticeFormikValues = {
  initialValues: (values?: NoticeInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      title: values?.title || "",
      ...(values?.description ? { description: values?.description } : {}),
      date: values?.date || "",
      visibility: values?.visibility || EventVisibilityEnum.OPEN,
      target: values?.target || TargetEnum.ALL,
      thumbnail: values?.thumbnail || "",
      ...GradeGroupFormik.initialValue(values),
    };
  },
  validationSchema: yup
    .object()
    .shape({
      title: yup.string().required("Title is required"),
      date: yup.string().required("Date is required"),
      description: yup.string(),
      grade_id: yup.string().when("target", ([target], schema) => {
        if (target === TargetEnum.STUDENTS)
          return schema.required("Grade field is required");
        return schema;
      }),
    })
    .concat(GradeGroupFormik.validationSchema),
};
export const NotificationFormikValues = {
  initialValues: (values?: NotificationInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      title: values?.title || "",
      ...(values?.description ? { description: values?.description } : {}),
      date: values?.date || moment().format("YYYY-MM-DD"),
      category: values?.category || NotificationCategoryEnum.GENERAL,
      user_lists: [],
      assets: [],
      ...GradeGroupFormik.initialValue(values),
    };
  },
  validationSchema: yup
    .object()
    .shape({
      title: yup.string().required("Title is required"),
      date: yup.string().required("Date is required"),
      description: yup.string(),
    })
    .concat(GradeGroupFormik.validationSchema),
};

export const SMSFormikValues = {
  initialValues: (values?: SMSInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      message: values?.message || "",
      date: values?.date || moment().format("YYYY-MM-DD"), // static
      target: values?.target || TargetEnum.ALL,
      delay: 2, // static
      recipients: values?.recipient?.join(", ") || "",
      ...GradeGroupFormik.initialValue(values),
    };
  },
  validationSchema: yup
    .object()
    .shape({
      message: yup.string().required("Message is required"),
      target: yup.string().required("Target is required"),
      grade_id: yup.string().when("target", ([target], schema) => {
        if (target === TargetEnum.STUDENTS)
          return schema.required("Grade field is required");
        return schema;
      }),
      recipients: yup.string().when("target", ([target], schema) => {
        if (target == TargetEnum.OTHERS)
          return schema.required("Recipients is required");
        return schema;
      }),
    })
    .concat(GradeGroupFormik.validationSchema),
};

export const getValidPhoneNumbersHandler = (numbers: string) => {
  let nums = numbers?.split(",") || [];
  // filter valid number;
  nums = nums.filter((num) => /^\d{10}$/.test(num?.trim()));
  // filter duplicate number;
  nums = [...new Set(nums)];
  return nums;
};
