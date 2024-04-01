import {
  ForumCategoryEnum,
  ForumInterface,
  ForumStatusEnum,
  RoleTypeEnum,
} from "interfaces";
import * as yup from "yup";

export const ForumFormik = {
  initialValues: (values?: Partial<ForumInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      ...(values?.resource_id ? { resource_id: values?.resource_id } : {}),
      ...(values?.visibility ? { visibility: values?.visibility } : {}),
      title: values?.title || "",
      description: values?.description || "",
      category: values?.category || ForumCategoryEnum.ASSIGNMENT,
      tagged: values?.tagged || [],
      tags: values?.tags || [],
    };
  },
  validationSchema: yup.object().shape({
    title: yup
      .string()
      .min(15, "Title must be of 15 char long")
      .required("Title is required"),
    description: yup
      .string()
      .min(50, "Description must be of 50 char long")
      .required("Description is required"),
  }),
};
