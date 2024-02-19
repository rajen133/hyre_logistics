import { GradeGroupFieldInterface } from "./utils.interface";
import { marksType } from "./grade.interface";

export interface GradeExamDetailsInterface {
  subject_id: string;
  date: string;
  start_time: string;
  end_time: string;
  code: Partial<marksType>;
  credit_hour: Partial<marksType>;
  pass_marks: Partial<marksType>;
  full_marks: Partial<marksType>;
}
export interface GradeExamInterface extends GradeGroupFieldInterface {
  id: string;
  exam_id: string;
  details: GradeExamDetailsInterface[];
  // just flag for FE
  isSameTime: boolean;
  isUpdateSubject: boolean;
}
