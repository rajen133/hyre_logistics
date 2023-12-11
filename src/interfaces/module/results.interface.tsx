export interface ResultsInterface {
  id: string;
  student_id: string;
  subject_id: string;
  obtained_marks: {
    th: number;
    pr: number;
    cas: number;
  };
}
