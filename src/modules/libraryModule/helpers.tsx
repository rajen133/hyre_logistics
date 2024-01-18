import { BookInterface, RackInterface, RoomInterface } from "interfaces";
import * as yup from "yup";

export const BookFormikValue = {
  initialValues: (values?: BookInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      grade_id: values?.grade_id || "",
      rack_id: values?.rack_id || "",
      room_id: values?.room_id || "",
      condition: values?.condition || "",
      quantity: values?.quantity || "",
      ...(values?.author ? { author: values?.author } : {}),
      ...(values?.isbn_no ? { isbn_no: values?.isbn_no } : {}),
      ...(values?.published_year
        ? { published_year: values?.published_year }
        : {}),
      ...(values?.edition ? { edition: values?.edition } : {}),
      ...(values?.publisher ? { publisher: values?.publisher } : {}),
    };
  },
  validationSchema: yup.object().shape({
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
  }),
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
