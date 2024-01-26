import { ResultsInterface } from "interfaces";

export interface ResultFormikInterface {
  year_id: string;
  grade_id: string;
  section_id: string;
  subject_id: string[];
  exam_id: string;
  marks_category: string;
  havePracticalMarks: boolean;
  haveTheoryMarks: boolean;
  marks: Partial<ResultsInterface>[];
}

interface MarksInterface {
  pr: string;
  th: string;
  total: string;
}
interface ResultInterface {
  gp: string;
  grade: string;
  subject_name: string;
  subject: {
    code: {
      th: string;
      pr: string;
    };
    name: string;
  };
  full_marks: MarksInterface;
  pass_marks: MarksInterface;
  credit_hour: MarksInterface;
  credit_hours: MarksInterface;
  grade_points: MarksInterface;
  obtained_marks: MarksInterface;
  obtained_grades: MarksInterface;
}
export interface StudentResultInterface {
  id: string;
  gpa: string;
  year: string;
  dob_ad: string;
  dob_bs: string;
  gender: string;
  result: ResultInterface[];
  roll_no: string;
  section: string;
  grade_id: string;
  exam_name: string;
  full_name: string;
  last_name: string;
  symbol_no: string;
  first_name: string;
  grade_name: string;
  roman_name: string;
  section_id: string;
  father_name: string;
  middle_name: string;
  mother_name: string;
  registration_no: string;
}

export interface ReportCardInterface {
  id: string;
  issue_date: string;
  additional_fields: any;
  results: {
    [studentID: string]: StudentResultInterface;
  };
}
