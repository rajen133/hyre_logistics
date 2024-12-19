import { TenantInterface } from "interfaces";
import * as yup from "yup";

export const TenantFormik = {
  initialValues: (values?: Partial<TenantInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      number: values?.number || "",
      name: values?.name || "",
      province_id: values?.province_id || "",
      district_id: values?.district_id || "",
      local_level_id: values?.local_level_id || "",
      contact_number: values?.contact_number || "",
      email: values?.email || "",
      logo: values?.logo,
      additional_details: {
        headteacher_name: values?.additional_details?.headteacher_name || "",
        signature: values?.additional_details?.signature || "",
        contact_no: values?.additional_details?.contact_no || "",
        contact_person_name:
          values?.additional_details?.contact_person_name || "",
        contact_person_contact_no:
          values?.additional_details?.contact_person_contact_no || "",
      },
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    email: yup.string().email().required("Name is required"),
    number: yup.string().required("Number is required"),
    province_id: yup.string().required("Province is required"),
    local_level_id: yup.string().required("Local level is required"),
    district_id: yup.string().required("District is required"),
    contact_number: yup.string().required("Contact is required"),
    logo: yup.string().required("Logo is required"),
  }),
};
