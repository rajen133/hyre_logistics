import { ResultsInterface } from "interfaces";
import * as yup from "yup";
import { GradeGroupFormik } from "../../utils";

export const ResultFormikValue = {
  marksValues: (values: Partial<ResultsInterface>) => {
    return {
      student_id: values?.student_id,
      subjects:
        values?.subjects?.map((e) => {
          return {
            subject_id: e?.subject_id || "",
            obtained_marks: {
              th: e?.obtained_marks?.th,
              pr: e?.obtained_marks?.pr,
              cas: e?.obtained_marks?.cas,
            },
          };
        }) || [],
    };
  },
  initialValues: (values) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      ...GradeGroupFormik.initialValue(values),
      subject_id: [],
      exam_id: "",
      marks: [],
      haveTheoryMarks: true,
      havePracticalMarks: true,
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
          student_id: yup.string().required("Exam is required"),
          subjects: yup.array().of(
            yup.object().shape({
              subject_id: yup.string().required("Subject is required"),
              obtained_marks: yup.object().shape({}),
            })
          ),
        })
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
      grade_id: "",
      section_id: "",
      exam_id: "",
    };
  },
  validationSchema: yup.object().shape({
    year_id: yup.string().required("Year is required"),
    grade_id: yup.string().required("Grade is required"),
    section_id: yup.string().required("Section is required"),
    exam_id: yup.string().required("Exam is required"),
  }),
};

export const tempReport: any = {
  id: "9b2cb617-3bba-446b-a530-d5e094846a26",
  results: {
    "1": {
      id: "754d74cb-258c-4e57-b58d-6863a90c94cd",
      gpa: "2.13",
      year: "2080",
      dob_ad: "2017-09-23",
      dob_bs: "7/6/2074",
      gender: 1,
      result: [
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.0",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "23",
            th: "34",
          },
          obtained_grades: {
            pr: "A+",
            th: "C",
          },
        },
        {
          gp: "3.2",
          grade_id: "B+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.8",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "22",
            th: "48",
          },
          obtained_grades: {
            pr: "A",
            th: "B",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.4",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "23",
            th: "38",
          },
          obtained_grades: {
            pr: "A+",
            th: "C+",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "20",
            th: "27",
          },
          obtained_grades: {
            pr: "A",
            th: "D",
          },
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.0",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "21",
            th: "32",
          },
          obtained_grades: {
            pr: "A",
            th: "C",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Yush  Nhuchhe",
      last_name: "Nhuchhe",
      symbol_no: null,
      first_name: "Yush ",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000795",
    },
    "2": {
      id: "4ec9bc2e-a72f-4168-943d-3fad894e201b",
      gpa: "2.07",
      year: "2080",
      dob_ad: "2016-09-22",
      dob_bs: "6/6/2073",
      gender: 0,
      result: [
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.2",
            th: "2.4",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "19",
            th: "39",
          },
          obtained_grades: {
            pr: "B+",
            th: "C+",
          },
        },
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.4",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "23",
            th: "41",
          },
          obtained_grades: {
            pr: "A+",
            th: "C+",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.8",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "21",
            th: "45",
          },
          obtained_grades: {
            pr: "A",
            th: "B",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.2",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "18",
            th: "28",
          },
          obtained_grades: {
            pr: "B+",
            th: "D",
          },
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.2",
            th: "2.4",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "18",
            th: "40",
          },
          obtained_grades: {
            pr: "B+",
            th: "C+",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Selina  Thapa",
      last_name: "Thapa",
      symbol_no: null,
      first_name: "Selina ",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000786",
    },
    "3": {
      id: "0dd4b321-d244-47ec-b8de-9cbcfffdb394",
      gpa: "2.27",
      year: "2080",
      dob_ad: "2017-10-25",
      dob_bs: "8/7/2074",
      gender: 1,
      result: [
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.4",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "24",
            th: "44",
          },
          obtained_grades: {
            pr: "A+",
            th: "C+",
          },
        },
        {
          gp: "3.6",
          grade_id: "A",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "3.2",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "25",
            th: "55",
          },
          obtained_grades: {
            pr: "A+",
            th: "B+",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "3.2",
          grade_id: "B+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.8",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "22",
            th: "51",
          },
          obtained_grades: {
            pr: "A",
            th: "B",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.2",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "18",
            th: "27",
          },
          obtained_grades: {
            pr: "B+",
            th: "D",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "1.6",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "21",
            th: "28",
          },
          obtained_grades: {
            pr: "A",
            th: "D",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Simon Moktan",
      last_name: "Moktan",
      symbol_no: null,
      first_name: "Simon",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000789",
    },
    "4": {
      id: "1be9d7fb-6319-45d3-b16c-3463982c8006",
      gpa: "INC",
      year: "2080",
      dob_ad: "2018-09-22",
      dob_bs: "6/6/2075",
      gender: 1,
      result: [
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.4",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "24",
            th: "41",
          },
          obtained_grades: {
            pr: "A+",
            th: "C+",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "25",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.4",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "23",
            th: "44",
          },
          obtained_grades: {
            pr: "A+",
            th: "C+",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.8",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "17",
            th: "27",
          },
          obtained_grades: {
            pr: "B",
            th: "D",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.2",
            th: "0.0",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "19",
            th: "23",
          },
          obtained_grades: {
            pr: "B+",
            th: "NG",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Safal Upreti",
      last_name: "Upreti",
      symbol_no: null,
      first_name: "Safal",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000792",
    },
    "5": {
      id: "1cb4e0d9-5a3e-45d8-a331-1c12d51647a2",
      gpa: "2.33",
      year: "2080",
      dob_ad: "2015-12-19",
      dob_bs: "4/9/2072",
      gender: 0,
      result: [
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.4",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "25",
            th: "39",
          },
          obtained_grades: {
            pr: "A+",
            th: "C+",
          },
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.0",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "25",
            th: "31",
          },
          obtained_grades: {
            pr: "A+",
            th: "C",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "3.2",
          grade_id: "B+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.8",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "25",
            th: "46",
          },
          obtained_grades: {
            pr: "A+",
            th: "B",
          },
        },
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.0",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "25",
            th: "35",
          },
          obtained_grades: {
            pr: "A+",
            th: "C",
          },
        },
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.4",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "25",
            th: "42",
          },
          obtained_grades: {
            pr: "A+",
            th: "C+",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Unisha Shah Shankhar",
      last_name: "Shankhar",
      symbol_no: null,
      first_name: "Unisha Shah",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000793",
    },
    "6": {
      id: "e2422fde-de85-4b2e-830a-c2094ed1feb4",
      gpa: "1.80",
      year: "2080",
      dob_ad: "2017-09-24",
      dob_bs: "8/6/2074",
      gender: 0,
      result: [
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "23",
            th: "28",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "1.6",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "22",
            th: "27",
          },
          obtained_grades: {
            pr: "A",
            th: "D",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.0",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "23",
            th: "31",
          },
          obtained_grades: {
            pr: "A+",
            th: "C",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.8",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "16",
            th: "27",
          },
          obtained_grades: {
            pr: "B",
            th: "D",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.2",
            th: "1.6",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "19",
            th: "27",
          },
          obtained_grades: {
            pr: "B+",
            th: "D",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Safalta  Manandhar",
      last_name: "Manandhar",
      symbol_no: null,
      first_name: "Safalta ",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000797",
    },
    "7": {
      id: "d1dcc29a-b588-4667-bfdb-20f0a58206a9",
      gpa: "2.67",
      year: "2080",
      dob_ad: "2016-10-24",
      dob_bs: "8/7/2073",
      gender: 0,
      result: [
        {
          gp: "3.2",
          grade_id: "B+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "3.2",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "22",
            th: "55",
          },
          obtained_grades: {
            pr: "A",
            th: "B+",
          },
        },
        {
          gp: "3.2",
          grade_id: "B+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.8",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "25",
            th: "49",
          },
          obtained_grades: {
            pr: "A+",
            th: "B",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "3.6",
          grade_id: "A",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "3.6",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "21",
            th: "60",
          },
          obtained_grades: {
            pr: "A",
            th: "A",
          },
        },
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.8",
            th: "2.4",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "17",
            th: "44",
          },
          obtained_grades: {
            pr: "B",
            th: "C+",
          },
        },
        {
          gp: "3.2",
          grade_id: "B+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "3.2",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "21",
            th: "57",
          },
          obtained_grades: {
            pr: "A",
            th: "B+",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Manish Shrestha",
      last_name: "Shrestha",
      symbol_no: null,
      first_name: "Manish",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000782",
    },
    "8": {
      id: "1202c971-94ba-4e00-8bd6-9101bf617259",
      gpa: "INC",
      year: "2080",
      dob_ad: "2016-11-24",
      dob_bs: "9/8/2073",
      gender: 0,
      result: [
        {
          gp: "3.6",
          grade_id: "A",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "3.2",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "25",
            th: "58",
          },
          obtained_grades: {
            pr: "A+",
            th: "B+",
          },
        },
        {
          gp: "3.2",
          grade_id: "B+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "3.2",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "25",
            th: "53",
          },
          obtained_grades: {
            pr: "A+",
            th: "B+",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: {
            th: "0.0",
          },
          subject_name: "Mathematics",
          obtained_marks: {
            pr: "20",
            th: "33",
          },
          obtained_grades: {
            th: "NG",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: [],
          subject_name: "Social Studies",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "20",
            th: "29",
          },
          obtained_grades: {
            pr: "A",
            th: "D",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            th: "2.8",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: null,
            th: "45",
          },
          obtained_grades: {
            th: "B",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Pranisha Shrestha",
      last_name: "Shrestha",
      symbol_no: null,
      first_name: "Pranisha",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000902",
    },
    "9": {
      id: "8c6a9d6e-f090-4af3-aa96-e5c88f624737",
      gpa: "2.33",
      year: "2080",
      dob_ad: "2015-11-25",
      dob_bs: "9/8/2072",
      gender: 0,
      result: [
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.4",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "23",
            th: "41",
          },
          obtained_grades: {
            pr: "A+",
            th: "C+",
          },
        },
        {
          gp: "3.6",
          grade_id: "A",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "3.6",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "20",
            th: "60",
          },
          obtained_grades: {
            pr: "A",
            th: "A",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.4",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "23",
            th: "44",
          },
          obtained_grades: {
            pr: "A+",
            th: "C+",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.8",
            th: "2.0",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "15",
            th: "33",
          },
          obtained_grades: {
            pr: "B",
            th: "C",
          },
        },
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.4",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "21",
            th: "39",
          },
          obtained_grades: {
            pr: "A",
            th: "C+",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Eliza  Bhaila",
      last_name: "Bhaila",
      symbol_no: null,
      first_name: "Eliza ",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000784",
    },
    "10": {
      id: "03a4ee6d-870b-4908-b29a-787a439eb487",
      gpa: "INC",
      year: "2080",
      dob_ad: "2018-09-22",
      dob_bs: "6/6/2075",
      gender: 0,
      result: [
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "1.6",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "20",
            th: "27",
          },
          obtained_grades: {
            pr: "A",
            th: "D",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "1.6",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "22",
            th: "27",
          },
          obtained_grades: {
            pr: "A",
            th: "D",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "0.0",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "22",
            th: "7",
          },
          obtained_grades: {
            pr: "A",
            th: "NG",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.8",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "15",
            th: "27",
          },
          obtained_grades: {
            pr: "B",
            th: "D",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.8",
            th: "1.6",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "15",
            th: "27",
          },
          obtained_grades: {
            pr: "B",
            th: "D",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Yangchhen  Moktan",
      last_name: "Moktan",
      symbol_no: null,
      first_name: "Yangchhen ",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000787",
    },
    "11": {
      id: "836b19fc-0457-422f-aef9-8d51512ecff8",
      gpa: "2.33",
      year: "2080",
      dob_ad: "2015-10-26",
      dob_bs: "9/7/2072",
      gender: 1,
      result: [
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.4",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "22",
            th: "44",
          },
          obtained_grades: {
            pr: "A",
            th: "C+",
          },
        },
        {
          gp: "3.2",
          grade_id: "B+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "3.2",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "21",
            th: "54",
          },
          obtained_grades: {
            pr: "A",
            th: "B+",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.4",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "22",
            th: "41",
          },
          obtained_grades: {
            pr: "A",
            th: "C+",
          },
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.8",
            th: "2.0",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "16",
            th: "34",
          },
          obtained_grades: {
            pr: "B",
            th: "C",
          },
        },
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.8",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "20",
            th: "48",
          },
          obtained_grades: {
            pr: "A",
            th: "B",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Aadarsha Poudel",
      last_name: "Poudel",
      symbol_no: null,
      first_name: "Aadarsha",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000798",
    },
    "12": {
      id: "b2d4f65b-c4c0-4693-9602-b0377745e13d",
      gpa: "INC",
      year: "2080",
      dob_ad: "2017-09-23",
      dob_bs: "7/6/2074",
      gender: 0,
      result: [
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "23",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "25",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "0.0",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "23",
            th: "24",
          },
          obtained_grades: {
            pr: "A+",
            th: "NG",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.8",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "15",
            th: "27",
          },
          obtained_grades: {
            pr: "B",
            th: "D",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "23",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Rina Khatri",
      last_name: "Khatri",
      symbol_no: null,
      first_name: "Rina",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000790",
    },
    "13": {
      id: "f291fcb9-7f0e-4c93-86e9-a2bcda8ccf92",
      gpa: "INC",
      year: "2080",
      dob_ad: "2015-10-26",
      dob_bs: "9/7/2072",
      gender: 0,
      result: [
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.0",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "25",
            th: "32",
          },
          obtained_grades: {
            pr: "A+",
            th: "C",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "0.0",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "25",
            th: "23",
          },
          obtained_grades: {
            pr: "A+",
            th: "NG",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "0.0",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "23",
            th: "20",
          },
          obtained_grades: {
            pr: "A+",
            th: "NG",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "24",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "23",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Nayara Phasikawa",
      last_name: "Phasikawa",
      symbol_no: null,
      first_name: "Nayara",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000783",
    },
    "14": {
      id: "310594dc-24b3-4a49-93e1-661a6ab9cfdd",
      gpa: "INC",
      year: "2080",
      dob_ad: "2016-12-22",
      dob_bs: "7/9/2073",
      gender: 0,
      result: [
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.0",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "20",
            th: "33",
          },
          obtained_grades: {
            pr: "A",
            th: "C",
          },
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.0",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "21",
            th: "35",
          },
          obtained_grades: {
            pr: "A",
            th: "C",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: {
            th: "0.0",
          },
          subject_name: "Mathematics",
          obtained_marks: {
            pr: "20",
            th: "32",
          },
          obtained_grades: {
            th: "NG",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: [],
          subject_name: "Social Studies",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.8",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "15",
            th: "27",
          },
          obtained_grades: {
            pr: "B",
            th: "D",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.2",
            th: "1.6",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "19",
            th: "27",
          },
          obtained_grades: {
            pr: "B+",
            th: "D",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Suhani Basukala",
      last_name: "Basukala",
      symbol_no: null,
      first_name: "Suhani",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000791",
    },
    "15": {
      id: "9ed95aac-2714-4ad3-b714-9a5ba468a02a",
      gpa: "INC",
      year: "2080",
      dob_ad: "2017-09-23",
      dob_bs: "7/6/2074",
      gender: 0,
      result: [
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "25",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.0",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "25",
            th: "30",
          },
          obtained_grades: {
            pr: "A+",
            th: "C",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: {
            th: "0.0",
          },
          subject_name: "Mathematics",
          obtained_marks: {
            pr: "19",
            th: "32",
          },
          obtained_grades: {
            th: "NG",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: [],
          subject_name: "Social Studies",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "25",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "25",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Pranisha  Shrestha",
      last_name: "Shrestha",
      symbol_no: null,
      first_name: "Pranisha ",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000780",
    },
    "16": {
      id: "85552a8f-5168-47ed-847c-f1209f3d4451",
      gpa: "2.00",
      year: "2080",
      dob_ad: "2015-10-24",
      dob_bs: "7/7/2072",
      gender: 0,
      result: [
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "23",
            th: "28",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.0",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "25",
            th: "32",
          },
          obtained_grades: {
            pr: "A+",
            th: "C",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.0",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "22",
            th: "35",
          },
          obtained_grades: {
            pr: "A",
            th: "C",
          },
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "23",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "24",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Tezaswi Libi",
      last_name: "Libi",
      symbol_no: null,
      first_name: "Tezaswi",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000785",
    },
    "17": {
      id: "6aee2b82-8594-4e84-9608-304d9b0d52b1",
      gpa: "1.93",
      year: "2080",
      dob_ad: "2016-11-23",
      dob_bs: "8/8/2073",
      gender: 1,
      result: [
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.0",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "20",
            th: "33",
          },
          obtained_grades: {
            pr: "A",
            th: "C",
          },
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.0",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "23",
            th: "35",
          },
          obtained_grades: {
            pr: "A+",
            th: "C",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "2.0",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "22",
            th: "35",
          },
          obtained_grades: {
            pr: "A",
            th: "C",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.2",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "19",
            th: "27",
          },
          obtained_grades: {
            pr: "B+",
            th: "D",
          },
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "23",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Anish Tamang",
      last_name: "Tamang",
      symbol_no: null,
      first_name: "Anish",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000788",
    },
    "18": {
      id: "e18edbe8-96c8-4906-a7f5-3e228f42d565",
      gpa: "INC",
      year: "2080",
      dob_ad: "2018-10-23",
      dob_bs: "6/7/2075",
      gender: 1,
      result: [
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "25",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "2.8",
          grade_id: "B",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "2.4",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "25",
            th: "41",
          },
          obtained_grades: {
            pr: "A+",
            th: "C+",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "3.6",
            th: "0.0",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "20",
            th: "7",
          },
          obtained_grades: {
            pr: "A",
            th: "NG",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.8",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "15",
            th: "27",
          },
          obtained_grades: {
            pr: "B",
            th: "D",
          },
        },
        {
          gp: "-",
          grade_id: "NG",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.8",
            th: "1.6",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "17",
            th: "27",
          },
          obtained_grades: {
            pr: "B",
            th: "D",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Isan Rijal",
      last_name: "Rijal",
      symbol_no: null,
      first_name: "Isan",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000781",
    },
    "19": {
      id: "362e4713-8ce3-44a1-b2c6-3ded7310d1c6",
      gpa: "1.87",
      year: "2080",
      dob_ad: "2016-10-23",
      dob_bs: "7/7/2073",
      gender: 1,
      result: [
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Nepali",
          obtained_marks: {
            pr: "23",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "English",
          obtained_marks: {
            pr: "25",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "0.0",
          grade_id: "NG",
          full_marks: {
            th: 100,
            total: 100,
          },
          pass_marks: {
            th: 32,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            th: 4,
          },
          grade_points: [],
          subject_name: "Mathematics",
          obtained_marks: {
            pr: null,
            th: null,
          },
          obtained_grades: [],
        },
        {
          gp: "2.4",
          grade_id: "C+",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "4.0",
            th: "1.6",
          },
          subject_name: "Social Studies",
          obtained_marks: {
            pr: "23",
            th: "27",
          },
          obtained_grades: {
            pr: "A+",
            th: "D",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.4",
            th: "1.6",
          },
          subject_name: "Economics",
          obtained_marks: {
            pr: "14",
            th: "27",
          },
          obtained_grades: {
            pr: "C+",
            th: "D",
          },
        },
        {
          gp: "2.0",
          grade_id: "C",
          full_marks: {
            pr: 25,
            th: 75,
            total: 100,
          },
          pass_marks: {
            pr: 8,
            th: 24,
            total: 32,
          },
          credit_hour: {
            total: 4,
          },
          credit_hours: {
            pr: 1,
            th: 3,
          },
          grade_points: {
            pr: "2.8",
            th: "1.6",
          },
          subject_name: "Accountancy",
          obtained_marks: {
            pr: "17",
            th: "27",
          },
          obtained_grades: {
            pr: "B",
            th: "D",
          },
        },
      ],
      roll_no: null,
      section: "A",
      grade_id: "f3683cda-a2ab-4d31-a20e-19f05581b8d9",
      exam_name: "First Terminal Examination",
      full_name: "Prince Raj Joshi",
      last_name: "Joshi",
      symbol_no: null,
      first_name: "Prince Raj",
      grade_name: "One",
      roman_name: "I",
      section_id: "8c0512b1-6d49-4386-897d-98982b2befad",
      father_name: null,
      middle_name: null,
      mother_name: null,
      registration_no: "18000796",
    },
  },
  issue_date: "2024-01-25",
  additional_fields: null,
};
