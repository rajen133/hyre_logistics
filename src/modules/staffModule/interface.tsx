import { GradeGroupFieldInterface } from "interfaces";

export interface TeachingDetailsRowFormInterface {
  staff_id: string;
  subject_id: string[];
  class_teacher?: number;
}
export interface TeachingDetailsFormInterface extends GradeGroupFieldInterface {
  data: TeachingDetailsRowFormInterface[];
  class_teacher?: string;
}

export interface AssignLevelFormInterface {
  user_level_id: string;
  staff_id: string;
  tenant_id: string;
  position_id?: string;
}
