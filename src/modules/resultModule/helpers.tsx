import * as yup from "yup";
import { GradeGroupFormik } from "utils";
import {
  ReportCardInterface,
  ResultsRowInterface,
  StudentResultInterface,
} from "./interfaces";
import { StudentInterface } from "interfaces";

export const ResultFormikValue = {
  marksValues: (values: Partial<ResultsRowInterface>) => {
    return {
      ...values,
      student_id: values?.student_id,
      subject_id: values?.subject_id || "",
      obtained_marks: {
        th: values?.obtained_marks?.th,
        pr: values?.obtained_marks?.pr,
        cas: values?.obtained_marks?.cas,
      },
    };
  },
  initialValues: (values: any) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      ...GradeGroupFormik.initialValue(values),
      subject_id: "",
      exam_id: "",
      marks: [],
    };
  },
  validationSchema: yup
    .object()
    .shape({
      year_id: yup.string().required("Year is required"),
      grade_id: yup.string().required("Grade is required"),
      exam_id: yup.string().required("Exam is required"),
      marks: yup.array().of(
        yup.object().shape({
          student_id: yup.string().required("Student is required"),
          obtained_marks: yup.object().shape({
            th: yup.number().min(0, " "),
            pr: yup.number().min(0, " "),
            cas: yup.number().min(0, " "),
          }),
        }),
      ),
    })
    .concat(GradeGroupFormik?.validationSchema),
};
export const PublishResultFormikValue = {
  initialValues: () => {
    return {
      ...GradeGroupFormik.initialValue({}),
      exam_id: "",
      issue_date: "",
    };
  },
  validationSchema: yup
    .object()
    .shape({
      year_id: yup.string().required("Year is required"),
      grade_id: yup.string().required("Grade is required"),
      exam_id: yup.string().required("Exam is required"),
      issue_date: yup.string().required("Issue date is required"),
    })
    .concat(GradeGroupFormik?.validationSchema),
};

export const LedgerFormikValue = {
  initialValues: () => {
    return {
      year_id: "",
      exam_id: "",
      ...GradeGroupFormik.initialValue(),
    };
  },
  validationSchema: yup
    .object()
    .shape({
      year_id: yup.string().required("Year is required"),
      grade_id: yup.string().required("Grade is required"),
      exam_id: yup.string().required("Exam is required"),
    })
    .concat(GradeGroupFormik.validationSchema),
};

export interface StudentResultRecordInterface extends StudentResultInterface {
  // exam_id, percentage
  examResults: Record<
    string,
    {
      percentage: number;
      gpa: string;
    }
  >;
  aggregatePercentageBasedOnContribution: number;
}
export const generateStudentLedgerHandler = (
  examContribution: Record<string, number> = {},
  ledgers: Record<string, ReportCardInterface> = {},
) => {
  try {
    //   contribution value must be 100%
    let totalContribution = (() => {
      let value = 0;
      Object?.keys(examContribution)?.forEach((e) => {
        value += examContribution?.[e];
      });
      return value;
    })();
    if (totalContribution !== 100) return {};

    //   student records with exam result
    let studentRecordWithResult: Record<
      string,
      Partial<StudentResultRecordInterface>
    > = {};
    Object.keys(ledgers)?.forEach((exam_id) => {
      Object.keys(ledgers?.[exam_id]?.results).forEach((studentId) => {
        // if student already exists
        if (studentRecordWithResult?.[studentId]) {
          // insert the exam percentage
          studentRecordWithResult[studentId].examResults[exam_id] = {
            percentage: ledgers[exam_id]?.results[studentId]?.percentage || 0,
            gpa: ledgers[exam_id]?.results[studentId]?.gpa || "0",
          };
        } else {
          studentRecordWithResult[studentId] = {
            ...ledgers?.[exam_id]?.results?.[studentId],
            examResults: {
              [exam_id]: {
                percentage:
                  ledgers[exam_id]?.results[studentId]?.percentage || 0,
                gpa: ledgers[exam_id]?.results[studentId]?.gpa || "0",
              },
            },
          };
        }
      });
    });

    // calculating aggregate result
    Object.keys(studentRecordWithResult).forEach((student_id) => {
      studentRecordWithResult[
        student_id
      ].aggregatePercentageBasedOnContribution = (() => {
        let aggregatePercentage = 0;
        Object.keys(studentRecordWithResult[student_id].examResults).forEach(
          (examId) => {
            const achievedPercentage =
              studentRecordWithResult[student_id]?.examResults?.[examId]
                ?.percentage;
            const contribution = examContribution[examId];
            aggregatePercentage += achievedPercentage * (contribution / 100);
          },
        );
        return aggregatePercentage;
      })();
    });

    return studentRecordWithResult;
  } catch (err) {
    console.log(err);
    return {};
  }
};
