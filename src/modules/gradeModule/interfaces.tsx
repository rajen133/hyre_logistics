import {
  GradeGroupFormFieldInterface,
  GradeRoutineInterface,
  GradeSubjectInterface,
  WeekDayEnum,
} from "interfaces";

export interface AssignSubjectPayloadInterface
  extends Partial<GradeGroupFormFieldInterface> {
  copy_previous_field?: number;
  subjects: GradeSubjectInterface[];
}

export enum RoutineActivityTypeEnum {
  ACTIVITY = "activity",
  SUBJECT = "subject",
}
export interface RoutineActivityInterface extends GradeRoutineInterface {
  type: RoutineActivityTypeEnum;
}

export interface RoutineFormInterface {
  grade_id: string;
  section_id: string;
  year_id: string;
  apply_to_all_day: boolean;
  data: {
    day: WeekDayEnum;
    activities: RoutineActivityInterface[];
  }[];
}
