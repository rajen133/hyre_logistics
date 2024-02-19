import { GradeGroupFieldInterface, StudentInterface } from "interfaces";

export interface FormStepperInterface {
  name: string;
  step: number;
  formValues: {
    [key: string]: any;
  };
}

export interface AssignStudentDetailsFormInterface
  extends GradeGroupFieldInterface {
  prefix?: string;
  to?: GradeGroupFieldInterface;
  type?: "assign_roll_number" | "upgrade_grade" | "upgrade_house";
  autoGenerateRollNo?: boolean;
  students?: StudentInterface[];
}

export interface AssignOptionalSubjectRowFormInterface
  extends StudentInterface {
  subjects: string[];
}
export interface AssignOptionalSubjectFormInterface
  extends GradeGroupFieldInterface {
  students: Partial<AssignOptionalSubjectRowFormInterface>[];
}
export interface AssignOptionalSubjectInterface
  extends GradeGroupFieldInterface {
  student_id: string;
  subjects: string[];
}
