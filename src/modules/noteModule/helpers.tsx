import { NoteInterface, NotePublishedEnum } from "interfaces";
import * as yup from "yup";
import { GradeGroupFormik } from "utils";

export const NoteFormikValues = {
  initialValues: (values?: Partial<NoteInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      ...(values?.description ? { description: values?.description } : {}),
      ...(values?.genre ? { genre: values?.genre } : {}),
      ...(values?.resource_link
        ? { resource_link: values?.resource_link }
        : {}),
      name: values?.name ? values?.name : "",
      file: values?.file || [],
      is_published: values?.is_published || NotePublishedEnum.UNPUBLISHED,
      ...GradeGroupFormik.initialValue(values),
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    file: yup.array().of(yup.string()),
  }),
};

export const AssignNoteFormikValues = {
  initialValues: (values?: Partial<NoteInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      ...GradeGroupFormik.initialValue(values),
    };
  },
  validationSchema: yup.object().shape({
    grade_id: yup.string().required("Grade is required"),
  }),
};
