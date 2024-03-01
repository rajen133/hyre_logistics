import * as yup from "yup";
import { StudentAttendanceFormInterface } from "./interface";
import { GradeGroupFormik, validateDateHandler } from "utils";
import { LeaveRequestStatusEnum, StatusColorEnum } from "interfaces";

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
  initialValues: () => {
    return {
      from: "",
      to: "",
      remarks: "",
    };
  },
  validationSchema: yup.object().shape({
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
