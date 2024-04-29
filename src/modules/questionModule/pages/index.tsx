import { lazy } from "react";

const EditQuestionPage = lazy(() => import("./EditQuestionPage"));
const QuestionPage = lazy(() => import("./QuestionPage"));
const GenerateQuestionPage = lazy(() => import("./GenerateQuestionPage"));

export { EditQuestionPage, QuestionPage, GenerateQuestionPage };
