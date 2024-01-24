import { SectionInterface } from "./section.interface";

export interface GradeInterface {
  name: string;
  code: string;
  id: string;
  sections?: SectionInterface[];
}

export interface LevelInterface {
  id: string;
  name: string;
  grades: string[];
}
export interface StreamInterface {
  id: string;
  name: string;
  level_id: string[];
}
