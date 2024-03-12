import { GradeFeeInterface, GradeGroupFieldInterface } from "interfaces";

export interface GradeFeeFormInterface extends GradeGroupFieldInterface {
  fees: GradeFeeInterface[];
}
