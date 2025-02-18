import { GradeGroupFormFieldInterface } from "./utils.interface";

export interface QuestionCategoryInterface {
  id: string;
  name: string;
}

export enum QuestionTypeEnum {
  SUBJECTIVE = 1,
  OBJECTIVE = 2,
}
export enum QuestionTextTypeEnum {
  TEXT = "text",
  IMAGE = "image",
}
export interface AnswersInterface {
  type: QuestionTextTypeEnum;
  answer: string;
  // just to control form
  answer_image?: string;
}

export interface QuestionInterface extends GradeGroupFormFieldInterface {
  id: string;
  type: QuestionTextTypeEnum;
  subject_id: string;
  question: string;
  question_type: QuestionTypeEnum;
  question_category_id: string;
  marks: number;
  unit: number;
  answers: AnswersInterface[];
  answer: string; // for handing subjective
  correct_answer: number;
}
