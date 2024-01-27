import * as yup from "yup";
import { StudentAttendanceFormInterface } from "./interface";
import { GradeGroupFormik, validateDateHandler } from "utils";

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
      subject_id: yup.string().required("Subject is required"),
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
