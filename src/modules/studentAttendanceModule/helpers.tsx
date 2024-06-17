import * as yup from "yup";
import { StudentAttendanceFormInterface } from "./interface";
import { GradeGroupFormik, validateDateHandler } from "utils";
import {
  LeaveRequestInterface,
  LeaveRequestStatusEnum,
  StatusColorEnum,
} from "interfaces";

export const StudentAttendanceFormik = {
  initialValues: (values?: Partial<StudentAttendanceFormInterface>) => {
    return {
      ...GradeGroupFormik.initialValue(values),
      attendances:
        values?.attendances?.map((e) => {
          return {
            student_id: e?.student_id,
            date: e?.date,
            status: e?.status,
            remarks: e?.remarks,
            fullName: e?.fullName,
            roll: e?.roll,
          };
        }) || [],
    };
  },
  validationSchema: yup
    .object()
    .shape({
      date: yup
        .string()
        .test("custom-validation", "Invalid field value", function (value) {
          const { message, isError } = validateDateHandler(value, {
            pastOnly: true,
          });
          return (
            !isError ||
            this.createError({
              path: "date",
              message: message,
            })
          );
        })
        .required("Date is required"),
      attendances: yup.array().of(yup.object().shape({})),
    })
    .concat(GradeGroupFormik.validationSchema),
};
export const LeaveRequestFormik = {
  studentInitialValues: () => {
    return {
      from: "",
      to: "",
      remarks: "",
    };
  },
  staffInitialValues: (values: Partial<LeaveRequestInterface>) => {
    return {
      year_id: values?.year_id,
      staff_id: values?.staff_id,
      leave_type_id: values?.leave_type_id,
      from: values?.from,
      to: values?.to,
      remarks: values?.remarks,
    };
  },
  staffValidationSchema: yup.object().shape({
    year_id: yup.string().required("Year is required"),
    staff_id: yup.string().required("Staff is required"),
    leave_type_id: yup.string().required("Type is required"),
    from: yup.string().required("From date is required"),
    remarks: yup.string().required("Reason for leave is required"),
    to: yup
      .string()
      .test("custom-validation", "Invalid field value", function (value) {
        const { message, isError } = validateDateHandler(value, {
          minDate: this.parent.from,
        });
        return (
          !isError ||
          this.createError({
            path: "to",
            message: message,
          })
        );
      }),
  }),

  studentValidationSchema: yup.object().shape({
    from: yup.string().required("From date is required"),
    remarks: yup.string().required("Reason for leave is required"),
    to: yup
      .string()
      .test("custom-validation", "Invalid field value", function (value) {
        const { message, isError } = validateDateHandler(value, {
          minDate: this.parent.from,
        });
        return (
          !isError ||
          this.createError({
            path: "to",
            message: message,
          })
        );
      }),
  }),
};

export const decodeLeaveRequestStatus = (status: LeaveRequestStatusEnum) => {
  switch (status) {
    case LeaveRequestStatusEnum.APPROVED:
      return {
        text: "Approved",
        color: StatusColorEnum.GREEN,
      };
    case LeaveRequestStatusEnum.DECLINED:
      return {
        text: "Declined",
        color: StatusColorEnum.RED,
      };
    default:
      return {
        text: "Pending",
        color: StatusColorEnum.YELLOW,
      };
  }
};
