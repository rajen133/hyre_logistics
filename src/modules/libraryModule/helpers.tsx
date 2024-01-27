import {
  BookInterface,
  LibrarySettingInterface,
  RackInterface,
  RoomInterface,
} from "interfaces";
import * as yup from "yup";
import { GradeGroupFormik } from "../../utils";

export const BookFormikValue = {
  initialValues: (values?: BookInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      rack_id: values?.rack_id || "",
      room_id: values?.room_id || "",
      condition: values?.condition || "",
      quantity: values?.quantity || "",
      ...GradeGroupFormik.initialValue(values),
      ...(values?.author ? { author: values?.author } : {}),
      ...(values?.isbn_no ? { isbn_no: values?.isbn_no } : {}),
      ...(values?.published_year
        ? { published_year: values?.published_year }
        : {}),
      ...(values?.edition ? { edition: values?.edition } : {}),
      ...(values?.publisher ? { publisher: values?.publisher } : {}),
    };
  },
  validationSchema: yup
    .object()
    .shape({
      name: yup.string().required("Name is required"),
      rack_id: yup.string().required("Rack is required"),
      room_id: yup.string().required("Room is required"),
      condition: yup.string().required("Condition is required"),
      isbn_no: yup
        .string()
        .min(13, "Invalid ISBN number")
        .max(13, "Invalid ISBN number"),
      quantity: yup
        .number()
        .min(1, "Quantity must be 1 or more")
        .required("Quantity is required"),
    })
    .concat(GradeGroupFormik.validationSchema),
};
export const BookQuantityFormikValue = {
  initialValues: (values?: Partial<BookInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      quantity: values?.quantity || "",
      new_quantity: "",
    };
  },
  validationSchema: yup.object().shape({
    id: yup.string().required("Book is required"),
    new_quantity: yup
      .number()
      .min(0, "Invalid quantity")
      .required("Quantity is required"),
  }),
};
export const RoomFormikValue = {
  initialValues: (values?: RoomInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
  }),
};
export const RackFormikValue = {
  initialValues: (values?: RackInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      room_id: values?.room_id || "",
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    room_id: yup.string().required("Room is required"),
  }),
};

export const LibrarySettingFormikValue = {
  initialValues: (values?: LibrarySettingInterface) => {
    return {
      default_validity_day: values?.default_validity_day || "",
      base_fine_student: values?.base_fine_student || "",
      per_day_fine_student: values?.per_day_fine_student || "",
      base_fine_staff: values?.base_fine_staff || "",
      per_day_fine_staff: values?.per_day_fine_staff || "",
    };
  },
  validationSchema: yup.object().shape({
    default_validity_day: yup.number().min(0, "Invalid validity day"),
    base_fine_student: yup.number().min(0, "Invalid base fine"),
    per_day_fine_student: yup.number().min(0, "Invalid per day fine"),
    base_fine_staff: yup.number().min(0, "Invalid base fine staff"),
    per_day_fine_staff: yup.number().min(0, "Invalid per day staff fine"),
  }),
};
