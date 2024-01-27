import { GradeGroupFieldInterface } from "./utils.interface";

export interface GradeExamDetailsInterface {
  subject_id: string;
  date: string;
  start_time: string;
  end_time: string;
  code: string;
  credit_hour: {
    th_credit_hour: number;
    pr_credit_hour: number;
  };
  pass_marks: {
    th_pass_marks: number;
    pr_pass_marks: number;
  };
  full_marks: {
    th_full_marks: number;
    pr_full_marks: number;
  };
}
export interface GradeExamInterface extends GradeGroupFieldInterface {
  id: string;
  exam_id: string;
  details: GradeExamDetailsInterface[];
  // just flag for FE
  isSameTime: boolean;
  isUpdateSubject: boolean;
}
