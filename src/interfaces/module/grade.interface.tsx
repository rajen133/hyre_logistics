import { SectionInterface } from "./section.interface";
import { WeekDayEnum, WeekEnum } from "./preference.interface";
import {
  GradeGroupFormFieldInterface,
  GradeRelatedInterface,
} from "./utils.interface";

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
  priority?: number;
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

export type marksType = {
  th?: number | string;
  pr?: number | string;
  cas?: number | string;
};
export interface GradeSubjectInterface {
  subject_id: string;
  is_optional?: number;
  priority?: number;
  code: Partial<marksType>;
  credit_hour: Partial<marksType>;
  pass_marks: Partial<marksType>;
  full_marks: Partial<marksType>;
}

export interface GradeRoutineInterface extends GradeRelatedInterface {
  day: WeekDayEnum;
  start_time: string;
  end_time: string;
  assigned_to?: string;
  subject_id?: string; // is optional
  label?: string; // for activities like break, eca and other non-related to subject.
  year_id: string;
}
