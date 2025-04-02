import {
  CountryType,
  IOrder,
  IOrderItems,
  IPackageInvoiceItem,
  IUserPackageOrderPayload,
  PackageStatusEnum,
  VALID_STATUS_TRANSITIONS,
} from "interfaces";
import * as yup from "yup";

export enum StepEnum {
  "BIDDING" = 0,
  "PACKAGE_DETAILS" = 1,
  "CHECKOUT" = 2,
}

export const OrderFormik = {
  assignRiderValue: (values?: Partial<IOrder>) => ({
    name: values?.pickupAgent?.name,
    email: values?.pickupAgent?.email,
    remarks: values?.pickupAgent?.remarks,
    phone: values?.pickupAgent?.phone,
  }),
  packageValues: (values?: Partial<IOrderItems>) => ({
    commodity: values?.commodity?.map((e) => e?._id) || [],
    description: values?.description,
    serialNumber: values?.serialNumber,
    length: values?.length,
    breadth: values?.breadth,
    height: values?.height,
    weight: values?.weight,
    quantityInBox: values?.quantityInBox,
    isHandleWithCare: values?.isHandleWithCare || false,
  }),
  invoicePackageValues: (values?: Partial<IPackageInvoiceItem>) => ({
    packageNumber: values?.packageNumber,
    serialNumber: values?.serialNumber,
    particular: values?.particular,
    HS_CODE: values?.HS_CODE,
    unitType: values?.unitType,
    quantity: values?.quantity,
    unitWeight: values?.unitWeight, // in KG
    totalWeight: values?.totalWeight,
    unitRate: values?.unitRate,
    amount: values?.amount,
  }),
  consigneeValues: (values?: Partial<IOrder>) => ({
    consignee: {
      name: values?.consignee?.name,
      email: values?.consignee?.email,
      country: values?.consignee?.country,
      phone: values?.consignee?.phone,
      secondaryPhone: values?.consignee?.secondaryPhone,
      address: {
        street: values?.consignee?.address?.street,
        city: values?.consignee?.address?.city,
        county: values?.consignee?.address?.county,
        postalCode: values?.consignee?.address?.postalCode,
      },
    },
  }),
  shipperValues: (values?: Partial<IOrder>) => ({
    shipper: {
      phone: values?.shipper?.phone,
      name: values?.shipper?.name,
      address: values?.shipper?.address,
      email: values?.shipper?.email,
      landmark: values?.shipper?.landmark,
    },
  }),
  pickupDetailsValues: (values?: Partial<IOrder>) => ({
    isSelfDrop: values?.isSelfDrop || false,
    pickupTimeSlot: values?.pickupTimeSlot,
    specialInstructionByCustomer: values?.specialInstructionByCustomer,
  }),
  invoiceValues: (values?: Partial<IOrder>) => ({
    invoice: {
      invoiceNumber: values?.invoice?.invoiceNumber, // same as wayBillNumber
      invoiceDate: values?.invoice?.invoiceDate, // invoice date w.r.t invoice
      referenceNumber: values?.invoice?.referenceNumber, // invoice number w.r.t invoice
      shipmentValue: values?.invoice?.shipmentValue,
      invoiceType: values?.invoice?.invoiceType,
      currency: values?.invoice?.currency,
      INCOTerms: values?.invoice?.INCOTerms,
      note: values?.invoice?.note,
      items:
        values?.invoice?.items?.map((e) =>
          OrderFormik.invoicePackageValues(e),
        ) || [],
      totalWeight: values?.invoice?.totalWeight,
      invoiceAmount: values?.invoice?.invoiceAmount,
    },
  }),
  initialValues: (values?: Partial<IUserPackageOrderPayload>) => {
    return {
      vendor: values?.vendor,
      weight: 1,
      deliveryType: values?.deliveryType,
      sourceCountry: values?.sourceCountry,
      destinationCountry: values?.destinationCountry,
      isSelfDrop: values?.isSelfDrop || false,
      pickupTimeSlot: values?.pickupTimeSlot,
      tempPackageItem: OrderFormik.packageValues(),
      consignee: {
        name: values?.consignee?.name,
        email: values?.consignee?.email,
        phone: values?.consignee?.phone,
      },
      itemsCustomer:
        values?.itemsCustomer?.map((e) => OrderFormik.packageValues()) || [],
      shipper: {
        phone: values?.shipper?.phone,
        name: values?.shipper?.name,
        email: values?.shipper?.email,
        landmark: values?.shipper?.landmark,
        address: values?.shipper?.address,
      },
      validateTempPackageItem: false,
      specialInstructionByCustomer: values?.specialInstructionByCustomer,
    };
  },
  fitValues: (values?: Partial<IUserPackageOrderPayload>): any => {
    return {
      payment: {
        hasPaid: false,
        proofOfReceipt: [],
        remarks: "",
      },
      deliveryType: values?.deliveryType,
      sourceCountry: values?.sourceCountry,
      destinationCountry: values?.destinationCountry,
      isSelfDrop: true,
      pickupTimeSlot: values?.pickupTimeSlot,
      copyPackageToInvoice: true,
      consignee: {
        name: values?.consignee?.name,
        email: values?.consignee?.email,
        phone: values?.consignee?.phone,
      },
      itemsVendor: values?.itemsVendor?.map((e) =>
        OrderFormik.packageValues(e),
      ) || [OrderFormik.packageValues({ serialNumber: 1 })],

      shipper: {
        phone: values?.shipper?.phone,
        name: values?.shipper?.name,
        email: values?.shipper?.email,
        landmark: values?.shipper?.landmark,
        address: values?.shipper?.address,
      },
      specialInstructionByCustomer: values?.specialInstructionByCustomer,
      ...OrderFormik.invoiceValues(),
    };
  },
  pickupDetailsValidationSchema: yup.object().shape({
    isSelfDrop: yup.boolean(),
    pickupTimeSlot: yup
      .string()
      .when("isSelfDrop", ([isSelfDrop], schema, options) => {
        if (isSelfDrop) {
          return schema;
        }
        return schema.required(" ");
      }),
  }),
  biddingValidationSchema: yup.object().shape({
    sourceCountry: yup.string().required(" "),
    destinationCountry: yup.string().required(" "),
    weight: yup.number().required(" "),
  }),
  itemValidationSchema: yup.object().shape({
    commodity: yup?.array().of(yup.string()),
    description: yup?.string().required(" "),
    quantityInBox: yup?.number().min(0, " ").required(" "),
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
      name: yup?.string().required(" "),
    }),
    itemsCustomer: yup.array(),
    shipper: yup.object().shape({
      phone: yup?.string().required(" "),
      name: yup?.string().required(" "),
      address: yup?.string().required(" "),
    }),
    specialInstructionByCustomer: yup?.string().required(" "),
    tempPackageItem: yup.object().when((values, schema, options) => {
      const isValidateTempPackageItem =
        options?.parent?.validateTempPackageItem;
      if (isValidateTempPackageItem) {
        return schema.shape({
          commodity: yup?.array().of(yup.string()).min(1, " "),
          description: yup?.string().required(" "),
          quantityInBox: yup?.number().min(0, " ").required(" "),
          length: yup?.number().min(0, " ").required(" "),
          height: yup?.number().min(0, " ").required(" "),
          breadth: yup?.number().min(0, " ").required(" "),
          weight: yup?.number().min(0, " ").required(" "),
        });
      }
      return schema.shape({});
    }),
  }),
  shipperValidationSchema: yup.object().shape({
    shipper: yup.object().shape({
      name: yup?.string().required(" "),
      phone: yup?.string().required(" "),
      address: yup?.string().required(" "),
    }),
  }),
  consigneeValidationSchema: yup.object().shape({
    consignee: yup.object().shape({
      name: yup?.string().required(" "),
      phone: yup?.string().required(" "),
      address: yup.object().shape({
        street: yup.string().required(" "),
        city: yup.string().required(" "),
        postalCode: yup.string().required(" "),
      }),
    }),
  }),
  assignRiderValidationSchema: yup.object().shape({
    name: yup?.string().required(" "),
    email: yup?.string(),
    phone: yup?.string().required(" "),
  }),
};

export const calculatePackageWeight = (orderItems: IOrderItems[]) => {
  return orderItems?.reduce((previousValue, currentValue) => {
    return previousValue + currentValue?.weight;
  }, 0);
};

export const getEditableFields = (status: PackageStatusEnum) => {
  const statusOrder = VALID_STATUS_TRANSITIONS?.[status]?.order;

  return {
    isPickupDetailsEditable: statusOrder >= 0 && statusOrder <= 9,
    isPackageEditable: statusOrder === 10, // Package editable only at status order 10
    isConsigneeEditable: statusOrder <= 12 && statusOrder >= 0, // Consignee editable from order 0 to 12
    isShipperEditable: statusOrder <= 9 && statusOrder >= 0, // Shipper and assigned rider editable from order 0 to 9
    isAssignedRiderEditable: statusOrder <= 9,
    canAcceptCashPayment: statusOrder >= 11 && statusOrder <= 14, // Cash payment allowed from order 11 to 14
    showPickupAgentInfo: statusOrder >= 9,
    showVendorPackages: statusOrder >= 10,
    takeLocationAsInputInTimeline: statusOrder >= 12,
  };
};

export const CanPay = (order: IOrder) => {
  const statusOrder = VALID_STATUS_TRANSITIONS?.[order?.status]?.order;
  const isFreightFinal = order?.isFreightFinal;
  const hasPaid = order?.payment.hasPaid;
  return statusOrder === 12 && !hasPaid && isFreightFinal;
};
