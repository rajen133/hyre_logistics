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
  prefix: string;
  autoGenerateRollNo: boolean;
  students: StudentInterface[];
}
