import {
  EventInterface,
  EventTargetEnum,
  EventTypeEnum,
  EventVisibilityEnum,
} from "interfaces";
import * as yup from "yup";

export const EventFormikValues = {
  initialValues: (values?: EventInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      title: values?.title || "",
      ...(values?.description ? { description: values?.description } : {}),
      date: values?.date || "",
      ...(values?.start_time ? { start_time: values?.start_time } : {}),
      ...(values?.end_time ? { end_time: values?.end_time } : {}),
      ...(values?.thumbnail ? { thumbnail: values?.thumbnail } : {}),
      visibility: values?.visibility || EventVisibilityEnum.OPEN,
      event_type: values?.event_type || EventTypeEnum.EVENTS,
      compulsory_to_attend: values?.compulsory_to_attend || 0,
      target: values?.target || EventTargetEnum.ALL,
      year_id: values?.year_id || "",
      grade_id: values?.grade_id || "",
      section_id: values?.section_id || "",
      invitees: values?.invitees || [],
      all_day_event: (values?.start_time && values?.end_time ? 0 : 1) || 0,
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
