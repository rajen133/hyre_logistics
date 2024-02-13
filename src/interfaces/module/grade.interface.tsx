import { SectionInterface } from "./section.interface";

export interface GradeInterface {
  name: string;
  code: string;
  id: string;
  sections?: SectionInterface[];
  stream_ids?: string[];
  level_ids?: string[];
  show_levels?: number;
  show_streams?: number;
  subject_wise_attendance?: number;
}

export interface LevelInterface {
  id: string;
  name: string;
  grades: string[];
  priority?: number;
}
export interface StreamInterface {
  id: string;
  name: string;
  grades: string[];
  priority?: number;
  level_ids: string[];
}
