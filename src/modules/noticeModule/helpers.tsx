import {
  EventTargetEnum,
  EventVisibilityEnum,
  NoticeInterface,
} from "interfaces";
import * as yup from "yup";

export const NoticeFormikValues = {
  initialValues: (values?: NoticeInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      title: values?.title || "",
      ...(values?.description ? { description: values?.description } : {}),
      date: values?.date || "",
      visibility: values?.visibility || EventVisibilityEnum.OPEN,
      target: values?.target || EventTargetEnum.ALL,
      year_id: values?.year_id || "",
      thumbnail: values?.thumbnail || "",
      grade_id: values?.grade_id || "",
      section_id: values?.section_id || "",
    };
  },
  validationSchema: yup.object().shape({
    title: yup.string().required("Title is required"),
    date: yup.string().required("Date is required"),
    description: yup.string(),
  }),
};

export const decodeEventTargetHandler = (target: EventTargetEnum) => {
  switch (target) {
    case EventTargetEnum.ALL:
      return "All";
    case EventTargetEnum.ALL_STAFFS:
      return "Staffs";
    case EventTargetEnum.OTHER_STAFFS:
      return "Other Staffs";
    case EventTargetEnum.STUDENTS:
      return "Students";
    case EventTargetEnum.TEACHERS:
      return "Teachers";
    default:
      return "Unknown";
  }
};
