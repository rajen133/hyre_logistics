import { IBadge, IDeliveryType } from "interfaces";
import * as yup from "yup";
export const DeliveryTypeFormik = {
  initialValue: (values?: Partial<IDeliveryType>) => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      name: values?.name || "",
      description: values?.description || "",
      icon: values?.icon || "",
      benefits: values?.benefits || [""],
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required(" "),
    description: yup.string().required(" "),
    icon: yup.string(),
    benefits: yup.array().of(yup.string()),
  }),
};
export const BadgeFormik = {
  initialValue: (values?: Partial<IBadge>) => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      name: values?.name || "",
      description: values?.description || "",
      icon: values?.icon || "",
      benchmark: values?.benchmark || [""],
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required(" "),
    description: yup.string().required(" "),
    icon: yup.string(),
    benchmark: yup.array().of(yup.string()),
  }),
};
