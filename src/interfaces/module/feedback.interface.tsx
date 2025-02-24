export enum FeedbackSuggestionTypeEnum {
  SUGGESTION = "suggestion",
  ACADEMIC_FEEDBACK = "feedback",
}
export enum FeedbackSuggestionStatusEnum {
  PENDING = "pending",
}
export interface FeedbackSuggestionInterface {
  id: string;
  type: FeedbackSuggestionTypeEnum;
  from_user_id?: string;
  remarks: string;
  seen_by: string;
  maintain_anonymity: number;
  listable_to_admin: 1 | 0;
  listable_to_receiver: 1 | 0;
  to_user_id: string;
  status: FeedbackSuggestionStatusEnum.PENDING;
  suggestion: {
    title: string;
    description: string;
    //   for academic feedback
    staff_id?: string;
    // can be subject_id or activity based on class routine
    subject_id?: string[];
    activity?: string[];
  };
}
