import {
  AssignmentInterface,
  AssignmentStatusEnum,
  StatusColorEnum,
} from "interfaces";
import * as yup from "yup";
import moment from "moment";
import { GradeGroupFormik, validateDateHandler } from "utils";

export const AssignmentFormikValues = {
  initialValues: (values?: Partial<AssignmentInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      ...(values?.description ? { description: values?.description } : {}),
      ...(values?.link ? { link: values?.link } : {}),
      ...(values?.point ? { point: values?.point } : {}),
      ...GradeGroupFormik.initialValue(values),
      allow_publish_to_forum: values?.allow_publish_to_forum || 0,
      subject_id: values?.subject_id ? values?.subject_id : "",
      title: values?.title ? values?.title : "",
      due_date:
        values?.due_date && moment(values?.due_date)?.format("YYYY-MM-DD"),
      time: values?.due_date && moment(values?.due_date)?.format("hh:mm"),
      submit_after_deadline: values?.submit_after_deadline || 0,
      is_compulsory: values?.is_compulsory || 0,
      send_notification: values?.send_notification || false,
      file: values?.file || [],
    };
  },
  validationSchema: yup
    .object()
    .shape({
      subject_id: yup.string().required("Subject field is required"),
      title: yup.string().required("Title field is required"),
      due_date: yup
        .string()
        .test("custom-validation", "Invalid field value", function (value) {
          const { message, isError } = validateDateHandler(value, {
            futureOnly: true,
            todayAlso: true,
          });
          return (
            !isError ||
            this.createError({
              path: "due_date",
              message: message,
            })
          );
        })
        .required("Due date field is required"),
      time: yup
        .string()
        .test("custom-validation", "Invalid field value", function (value) {
          const date = this?.parent?.due_date;
          if (!date) {
            return this.createError({
              path: "time",
              message: "Please select a date before selecting time",
            });
          }
          const fullDateTime = date + " " + value;
          const { isError } = validateDateHandler(fullDateTime, {
            futureOnly: true,
          });
          return (
            !isError ||
            this.createError({
              path: "time",
              message: "Please select a future time",
            })
          );
        })
        .required("Time field is required"),
      submit_after_deadline: yup.number(),
      is_compulsory: yup.number(),
      point: yup.number().min(0, "Invalid point"),
      file: yup.array().of(yup.string()),
    })
    .concat(GradeGroupFormik.validationSchema),
};

export const decodeAssignmentStatusHandler = (status: AssignmentStatusEnum) => {
  switch (status) {
    case AssignmentStatusEnum.DONE:
      return {
        text: "Done",
        color: StatusColorEnum.GREEN,
      };
    case AssignmentStatusEnum.REDO:
      return {
        text: "Redo",
        color: StatusColorEnum.YELLOW,
      };
    case AssignmentStatusEnum.REJECTED:
      return {
        text: "Rejected",
        color: StatusColorEnum.RED,
      };
    case AssignmentStatusEnum.SUBMITTED:
      return {
        text: "Submitted",
        color: StatusColorEnum.BLUE,
      };
    default:
      return {
        text: "Pending",
        color: StatusColorEnum.PINK,
      };
  }
};
