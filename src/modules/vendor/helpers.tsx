import { IVendor } from "interfaces";
import * as yup from "yup";
export const VendorFormik = {
  initialValue: (values?: Partial<IVendor>) => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      name: values?.name || "",
      service: "HYRE_CARGO",
      vendorType: "vendor:international_cargo",
      displayPicture: values?.displayPicture,
      legalName: values?.legalName,
      logo: values?.logo,
      website: values?.website,
      primaryEmail: values?.primaryEmail,
      phone: values?.phone,
      secondaryPhone: values?.secondaryPhone,
      badge: values?.badge,
      pan: {
        number: values?.pan?.number,
        image: values?.pan?.image || "uploads/display_picture_1707306000.png", //TODO: remove
        isVatRegistered: values?.pan?.isVatRegistered || false,
        remarks: values?.pan?.remarks,
      },
      ocr: {
        number: values?.ocr?.number,
        image: values?.ocr?.image || "uploads/display_picture_1707306000.png", //TODO: remove
        remarks: values?.ocr?.remarks,
      },
      ward: {
        number: values?.ward?.number,
        image: values?.ward?.image,
        remarks: values?.ward?.remarks,
      },
      contract: {
        document: values?.contract?.document,
        description: values?.contract?.description,
      },
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required(" "),
    legalName: yup.string().required(" "),
    primaryEmail: yup.string().email().required(" "),
    phone: yup.string().required(""),
  }),
};
