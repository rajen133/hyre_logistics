import {
  IBidding,
  IBiddingDeliveryOptions,
  IOrderItems,
  IUserPackageOrderPayload,
} from "interfaces";
import * as yup from "yup";
export enum StepEnum {
  "BIDDING" = 0,
  "COURIER_SELECTION" = 1,
  "PACKAGE_DETAILS" = 2,
  "CHECKOUT" = 3,
}

export const OrderFormik = {
  orderItemsValues: (values?: Partial<IOrderItems>) => ({
    commodity: values?.commodity || [],
    description: values?.description,
    length: values?.length,
    breadth: values?.breadth,
    height: values?.height,
    weight: values?.weight,
  }),
  initialValues: (values?: Partial<IUserPackageOrderPayload>) => {
    return {
      vendor: values?.vendor,
      deliveryType: values?.deliveryType,
      sourceCountry: values?.sourceCountry,
      destinationCountry: values?.destinationCountry,
      isSelfDrop: values?.isSelfDrop || false,
      pickupTimeSlot: values?.pickupTimeSlot,
      consignee: {
        profile: values?.consignee?.profile,
      },
      itemsCustomer:
        values?.itemsCustomer?.map((e) => OrderFormik.orderItemsValues()) || [],
      shipper: {
        phone: values?.shipper?.phone,
        name: values?.shipper?.name,
        address: values?.shipper?.address,
      },
      specialInstructionByCustomer: values?.specialInstructionByCustomer,
    };
  },
  biddingValidationSchema: yup.object().shape({
    sourceCountry: yup.string().required(" "),
    destinationCountry: yup.string().required(" "),
    weight: yup.number().required(" "),
  }),
  customerItemValidationSchema: yup.object().shape({
    commodity: yup?.array().of(yup.string()).min(1, " "),
    description: yup?.string().required(" "),
    length: yup?.number().min(0, " ").required(" "),
    height: yup?.number().min(0, " ").required(" "),
    breadth: yup?.number().min(0, " ").required(" "),
    weight: yup?.number().min(0, " ").required(" "),
  }),
  validationSchema: yup.object().shape({
    isSelfDrop: yup.boolean(),
    vendor: yup.string().required(" "),
    deliveryType: yup.string().required(" "),
    sourceCountry: yup.string().required(" "),
    destinationCountry: yup.string().required(" "),
    pickupTimeSlot: yup
      .string()
      .when("isSelfDrop", ([isSelfDrop], schema, options) => {
        if (isSelfDrop) {
          return schema;
        }
        return schema.required(" ");
      }),
    consignee: yup.object().shape({
      profile: yup?.string().required(" "),
    }),
    itemsCustomer: yup.array(),
    shipper: yup.object().shape({
      phone: yup?.string().required(" "),
      name: yup?.string().required(" "),
      address: yup?.string().required(" "),
    }),
    specialInstructionByCustomer: yup?.string().required(" "),
  }),
};

export const getBiddingDetails = (
  vendor: string,
  deliveryType: string,
  bidding: Partial<IBidding>[],
) => {
  let vendorDetails: Partial<IBidding> | undefined;
  let packageDetails: IBiddingDeliveryOptions | undefined;

  for (const e of bidding || []) {
    if (!vendorDetails && e?.vendor?._id === vendor) {
      vendorDetails = e;
    }
    if (!packageDetails) {
      packageDetails = e?.deliveryOptions?.find(
        (d) => d?.deliveryType?._id === deliveryType,
      );
    }
    if (vendorDetails && packageDetails) break; // Exit early when both values are found
  }

  return { vendorDetails, packageDetails };
};

export const calculatePackageWeight = (formValue: IUserPackageOrderPayload) => {
  return formValue?.itemsCustomer?.reduce((previousValue, currentValue) => {
    return previousValue + currentValue?.weight;
  }, 0);
};
