import { GradeGroupFormFieldInterface, StudentInterface } from "interfaces";

export interface ResultsRowInterface extends StudentInterface {
  student_id?: string;
  subject_id?: string;
  obtained_marks?: {
    th?: number;
    pr?: number;
    cas?: number;
  };
}
export interface ResultFormikInterface extends GradeGroupFormFieldInterface {
  subject_id: string;
  exam_id: string;
  marks_category: string;
  marks: Partial<ResultsRowInterface>[];
}

interface MarksInterface {
  pr: string;
  th: string;
  cas?: string;
  total: string;
}
export interface ResultInterface {
  gp: string;
  grade: string;
  subject_name: string;
  subject: {
    code: {
      th: string;
      pr: string;
    };
    name: string;
    id: string;
  };
  full_marks: MarksInterface;
  pass_marks: MarksInterface;
  credit_hour: MarksInterface;
  credit_hours: MarksInterface;
  grade_points: MarksInterface;
  obtained_marks: MarksInterface;
  obtained_grades: MarksInterface;
  percentage: MarksInterface;
}
export interface StudentResultInterface {
  id: string;
  gpa: string;
  percentage: number;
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

export interface ReportExamSubjectsInterface {
  _id: string;
  name: string;
  havePR: boolean;
  haveTH: boolean;
  haveCAS: boolean;
}

export interface LedgerFilterFormInterface
  extends GradeGroupFormFieldInterface {
  exam_id: string;
  show_mark_obtained?: boolean;
  show_grade_point?: boolean;
  show_marks_out_of_100?: boolean;
  show_grade?: boolean;
  showSchoolDetails?: boolean;
}
