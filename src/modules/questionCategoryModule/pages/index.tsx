import { lazy } from "react";

const EditQuestionCategoryPage = lazy(
  () => import("./EditQuestionCategoryPage"),
);
const QuestionCategoryPage = lazy(() => import("./QuestionCategoryPage"));

export { EditQuestionCategoryPage, QuestionCategoryPage };
