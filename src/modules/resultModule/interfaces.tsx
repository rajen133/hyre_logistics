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
