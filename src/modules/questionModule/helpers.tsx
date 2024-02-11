import {
  AnswersInterface,
  QuestionInterface,
  QuestionTextTypeEnum,
  QuestionTypeEnum,
} from "interfaces";
import * as yup from "yup";
import { GradeGroupFormik } from "../../utils";

export const QuestionFormikValue = {
  answers: (answer?: AnswersInterface) => {
    return {
      type: answer?.type || QuestionTextTypeEnum.TEXT,
      answer:
        answer?.type === QuestionTextTypeEnum.TEXT && (answer?.answer || ""),
      answer_image:
        answer?.type === QuestionTextTypeEnum.IMAGE && (answer?.answer || ""),
    };
  },
  initialValues: (values?: QuestionInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      ...GradeGroupFormik.initialValue(values),
      subject_id: values?.subject_id,
      type: values?.type || QuestionTextTypeEnum.TEXT,
      question: values?.question, // for text
      question_image: values?.question, // for image
      unit: values?.unit,
      question_type_id: values?.question_type_id || QuestionTypeEnum.OBJECTIVE,
      question_category_id: values?.question_category_id,
      marks: values?.marks,
      answers:
        values?.question_type_id == QuestionTypeEnum.OBJECTIVE
          ? (Array.isArray(values?.answers) &&
              values?.answers?.map((e) => QuestionFormikValue.answers(e))) ||
            []
          : [], // for handling objective
      answer:
        values?.question_type_id == QuestionTypeEnum.SUBJECTIVE
          ? values?.answers || ""
          : "", // for handing subjective
      correct_answer: values?.correct_answer || 0,
    };
  },
  validationSchema: yup
    .object()
    .shape({
      subject_id: yup.string().required("Subject is required"),
      question: yup.string().when("type", ([type], schema) => {
        if (type == QuestionTextTypeEnum.TEXT) {
          return schema.required("Question is required");
        }
        return schema;
      }),
      question_image: yup.string().when("type", ([type], schema) => {
        if (type == QuestionTextTypeEnum.IMAGE) {
          return schema.required("Question is required");
        }
        return schema;
      }),
      unit: yup.number().required("Unit is required"),
      question_type: yup.string().required("Question type is required"),
      question_category_id: yup
        .string()
        .required("Question category is required"),
      marks: yup.number().min(0, "Invalid marks").required("Marks is required"),
      answers: yup
        .array()
        .of(
          yup.object().shape({
            answer: yup.string().when("type", ([type], schema) => {
              if (type == QuestionTextTypeEnum.TEXT) {
                return schema.required("");
              }
              return schema;
            }),
            answer_image: yup.string().when("type", ([type], schema) => {
              if (type == QuestionTextTypeEnum.IMAGE) {
                return schema.required("");
              }
              return schema;
            }),
          })
        )
        .when("question_type", ([question_type], schema) => {
          if (question_type == QuestionTypeEnum.OBJECTIVE) {
            return schema.min(1, "At least one options should be included");
          }
          return schema;
        }), // for handling objective
      answer: yup.string().when("question_type", ([question_type], schema) => {
        if (question_type == QuestionTypeEnum.SUBJECTIVE) {
          return schema.required("Answer is required");
        }
        return schema;
      }),
      correct_answer: yup
        .number()
        .when("question_type", ([question_type], schema) => {
          if (question_type == QuestionTypeEnum.OBJECTIVE) {
            return schema.required("Correct answer is required");
          }
          return schema;
        }),
    })
    .concat(GradeGroupFormik.validationSchema),
};
