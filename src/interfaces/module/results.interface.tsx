export interface ResultsInterface {
  id?: string;
  student_id?: string;
  subjects?: {
    subject_id?: string;
    obtained_marks?: {
      th?: number;
      pr?: number;
      cas?: number;
    };
  }[];
}
