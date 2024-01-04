import * as yup from "yup";
import { StudentAttendanceFormInterface } from "./interface";
import { validateDateHandler } from "../../utils";

export const StudentAttendanceFormik = {
  initialValues: (values?: Partial<StudentAttendanceFormInterface>) => {
    return {
      year_id: values?.year_id,
      grade_id: "",
      section_id: "",
      subject_id: "",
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
  validationSchema: yup.object().shape({
    grade_id: yup.string().required("Grade is required"),
    year_id: yup.string().required("Year is required"),
    subject_id: yup.string().required("Subject is required"),
    section_id: yup.string().required("Section is required"),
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
  }),
};
