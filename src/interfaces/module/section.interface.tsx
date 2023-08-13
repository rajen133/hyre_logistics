import { GradeInterface } from "./grade.interface";

export interface SectionInterface {
  name: string;
  code: string;
  id: string;
  grades: GradeInterface[];
}
