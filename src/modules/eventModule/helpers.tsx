import {
  EventInterface,
  TargetEnum,
  EventTypeEnum,
  EventVisibilityEnum,
} from "interfaces";
import * as yup from "yup";
import { GradeFormikValue } from "../gradeModule/helpers";
import { GradeGroupFormik } from "../../utils";

export const EventFormikValues = {
  initialValues: (values?: Partial<EventInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      title: values?.title || "",
      ...(values?.description ? { description: values?.description } : {}),
      date: values?.date || "",
      ...(values?.start_time ? { start_time: values?.start_time } : {}),
      ...(values?.end_time ? { end_time: values?.end_time } : {}),
      ...(values?.thumbnail ? { thumbnail: values?.thumbnail } : {}),
      visibility: values?.visibility || EventVisibilityEnum.OPEN,
      event_type_id: values?.event_type_id || EventTypeEnum.EVENTS,
      compulsory_to_attend: values?.compulsory_to_attend || 0,
      target: values?.target || TargetEnum.ALL,
      ...GradeGroupFormik.initialValue(values),
      invitees: values?.invitees || [],
      all_day_event: (values?.start_time && values?.end_time ? 0 : 1) || 0,
    };
  },
  validationSchema: yup
    .object()
    .shape({
      title: yup.string().required("Title is required"),
      date: yup.string().required("Date is required"),
      description: yup.string(),
    })
    .concat(GradeGroupFormik.validationSchema),
};
