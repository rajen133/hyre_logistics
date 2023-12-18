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
      description: values?.description || "",
      date: values?.date || "",
      start_time: values?.start_time || "",
      end_time: values?.end_time || "",
      visibility: values?.visibility || EventVisibilityEnum.OPEN,
      event_type: values?.event_type || EventTypeEnum.EVENTS,
      compulsory_to_attend: values?.compulsory_to_attend || 0,
      target: values?.target || EventTargetEnum.ALL,
      year_id: values?.year_id || "",
      grade_id: values?.grade_id || "",
      section_id: values?.section_id || "",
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
