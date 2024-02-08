import {
  BookInterface,
  BookTypeEnum,
  LibrarySettingInterface,
  RackInterface,
  RoomInterface,
} from "interfaces";
import * as yup from "yup";
import { GradeGroupFormik, validateDateHandler } from "utils";
import { CheckoutBookInterface } from "./interfaces";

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
export const CheckoutBookFormikValue = {
  initialValues: (values?: Partial<CheckoutBookInterface>) => {
    return {
      expired_on: values?.expired_on,
      reserved_on: values?.reserved_on,
      reserved_till: values?.reserved_till,
      returned_on: values?.returned_on,
      issued_on: values?.issued_on,
      book_id: values?.book_id,
      user_id: values?.user_id,
      type: values?.type,
    };
  },
  validationSchema: yup.object().shape({
    book_id: yup.string().required("Book is required"),
    user_id: yup.string().required("User is required"),
    expired_on: yup
      .string()
      .when("type", ([type], schema) => {
        if (type == BookTypeEnum.ISSUE)
          return schema.required("Expired on is required");
        return schema;
      })
      .test("custom-validation", "Invalid field value", function (value) {
        const { message, isError } = validateDateHandler(value, {
          todayAlso: true,
          minDate: this.parent.issued_on,
        });
        if (this.parent.type != BookTypeEnum.ISSUE) {
          return true;
        }
        return (
          !isError ||
          this.createError({
            path: "expired_on",
            message: message,
          })
        );
      }),
    issued_on: yup.string().when("type", ([type], schema) => {
      if (type == BookTypeEnum.ISSUE || type == BookTypeEnum.RETURN)
        return schema.required("Issued on is required");
      return schema;
    }),
    reserved_on: yup.string().when("type", ([type], schema) => {
      if (type == BookTypeEnum.RESERVE)
        return schema.required("Reserved on is required");
      return schema;
    }),
    reserved_till: yup
      .string()
      .when(["type"], ([type], schema) => {
        if (type == BookTypeEnum.RESERVE) {
          return schema.required("Reserved till is required");
        }
        return schema;
      })
      .test("custom-validation", "Invalid field value", function (value) {
        const { message, isError } = validateDateHandler(value, {
          todayAlso: true,
          minDate: this.parent.reserved_on,
        });
        if (this.parent.type != BookTypeEnum.RESERVE) {
          return true;
        }
        return (
          !isError ||
          this.createError({
            path: "reserved_till",
            message: message,
          })
        );
      }),
    returned_on: yup
      .string()
      .when("type", ([type], schema) => {
        if (type == BookTypeEnum.RETURN)
          return schema.required("Returned on is required");
        return schema;
      })
      .test("custom-validation", "Invalid field value", function (value) {
        const { message, isError } = validateDateHandler(value, {
          todayAlso: true,
          minDate: this.parent.issued_on,
        });
        if (this.parent.type != BookTypeEnum.RETURN) {
          return true;
        }
        return (
          !isError ||
          this.createError({
            path: "returned_on",
            message: message,
          })
        );
      }),
  }),
};
export const LibrarySettingFormikValue = {
  initialValues: (values?: Partial<LibrarySettingInterface>) => {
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
