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
  type?: "assign_roll_number" | "upgrade_grade" | "upgrade_house";
  autoGenerateRollNo?: boolean;
  students?: StudentInterface[];
}
