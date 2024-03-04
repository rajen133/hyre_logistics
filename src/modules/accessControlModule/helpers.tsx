import { StudentAttributeParentNameEnum, UserLevelInterface } from "interfaces";
import * as yup from "yup";

export const UserLevelFormikValue = {
  initialValues: (values?: Partial<UserLevelInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      level_id: values?.level,
      priority: values?.priority,
      level_ids: values?.level_ids || [],
    };
  },
  validationSchema: yup.object().shape({
    level: yup.string().required("Level is required"),
    priority: yup.number().required("Priority is required"),
  }),
};
export const AssignPermissionFormikValue = {
  initialValues: () => {
    return {};
  },
  validationSchema: yup.object().shape({}),
};
export const StudentAttributeFormik = {
  initialValues: (values: any) => {
    return {
      [StudentAttributeParentNameEnum.BASIC_INFORMATION]: [],
      [StudentAttributeParentNameEnum.FAMILIES]: [],
      [StudentAttributeParentNameEnum.EMERGENCY_CONTACT]: [],
      [StudentAttributeParentNameEnum.CONTACT_INFORMATION]: [],
      ...values,
    };
  },
  validationSchema: yup.object().shape({}),
};
