import {
  FeedbackSuggestionTypeEnum,
  FeedbackSuggestionInterface,
} from "interfaces";
import * as yup from "yup";

export const FeedbackSuggestionFormik = {
  initialValues: (
    values?: Partial<FeedbackSuggestionInterface>,
  ): Partial<FeedbackSuggestionInterface> => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      type: values?.type || FeedbackSuggestionTypeEnum.SUGGESTION,
      maintain_anonymity: values?.maintain_anonymity || 1,
      listable_to_admin: values?.listable_to_admin || 1,
      listable_to_receiver: values?.listable_to_receiver || 0,
      suggestion: {
        title: values?.suggestion?.title || "",
        description: values?.suggestion?.description || "",
        //   for academic feedback
        ...(values?.suggestion?.staff_id
          ? { staff_id: values?.suggestion?.staff_id }
          : {}),

        // can be subject_id or activity based on class routine
        subject_id: values?.suggestion?.subject_id || [],
        activity: values?.suggestion?.activity || [],
      },
    };
  },
  validationSchema: yup.object().shape({
    type: yup.string().required(" "),
    suggestion: yup.object().shape({
      description: yup.string().required(" "),
      title: yup.string().required(" "),
    }),
  }),
};
