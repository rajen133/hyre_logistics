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
      description: values?.title || "",
      date: values?.title || "",
      start_time: values?.title || "",
      end_time: values?.title || "",
      visibility: values?.visibility || EventVisibilityEnum.OPEN,
      event_type: values?.event_type || EventTypeEnum.EVENTS,
      compulsory_to_attend: values?.compulsory_to_attend || 0,
      target: values?.target || EventTargetEnum.ALL,
      year_id: values?.title || "",
      grade_id: values?.title || "",
      section_id: values?.title || "",
      invitees: values?.invitees || [],
      all_day_event: values?.all_day_event || 0,
    };
  },
  validationSchema: yup.object().shape({
    title: yup.string().required("Title is required"),
    date: yup.string().required("Date is required"),
    description: yup.string().required("Description is required"),
  }),
};
