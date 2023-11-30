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

export interface QuestionInterface {
  id: string;
  type: QuestionTextTypeEnum;
  year_id: string;
  grade_id: string;
  subject_id: string;
  question: string;
  question_type: QuestionTypeEnum;
  question_category_id: string;
  marks: number;
  unit: number;
  answers: string | AnswersInterface[];
  answer: string; // for handing subjective
  correct_answer: number;
}
