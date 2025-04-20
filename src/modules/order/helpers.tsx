import {
  IConsignee,
  IOrder,
  IOrderItems,
  IPackageCharge,
  IPackageInvoice,
  IPackageInvoiceItem,
  IPickupAgent,
  IShipper,
  IUserPackageOrderPayload,
  PackageStatusEnum,
  VALID_STATUS_TRANSITIONS,
} from "interfaces";
import * as yup from "yup";
import { calcVolumetricWeight } from "utils";
import moment from "moment";
import {
  ChargesValidationSchema,
  ChargesValues,
  ConsigneeValidationSchema,
  ConsigneeValues,
  InvoiceValues,
  ItemValidationSchema,
  PackageItemsValues,
  ShipperValidationSchema,
  ShipperValues,
} from "./formikValues";

export enum StepEnum {
  "BIDDING" = 0,
  "PACKAGE_DETAILS" = 1,
  "CHECKOUT" = 2,
}

export const FITFormik = {
  initialValues: (values?: Partial<IOrder>): any => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      bookedDate: values?.bookedDate || moment().format("YYYY-MM-DD"),
      trackingID: values?.trackingID,
      vendor: values?.vendor?._id,
      forwardingNumber: values?.forwardingNumber,
      serviceProvider: values?.serviceProvider, // like DHL - DHL EXPRESS-EX LHR
      carrier: values?.carrier,
      isDox: values?.isDox || false,

      sourceCountry: values?.sourceCountry,
      destinationCountry: values?.destinationCountry,
      deliveryType: values?.deliveryType?._id,

      itemsVendor: values?.itemsVendor?.map((e) => PackageItemsValues(e)) || [
        PackageItemsValues({ serialNumber: 1 }),
      ],

      charges: values?.charges?.map((e) => ChargesValues(e)) || [],

      ...ConsigneeValues(values?.consignee),
      ...ShipperValues(values?.shipper),
      ...InvoiceValues(values?.invoice),
    };
  },
  validationSchema: yup
    .object()
    .shape({
      sourceCountry: yup.string().required(" "),
      destinationCountry: yup.string().required(" "),
      deliveryType: yup.string().required(" "),
      itemsVendor: yup.array().of(ItemValidationSchema),
    })
    .concat(ShipperValidationSchema)
    .concat(ConsigneeValidationSchema)
    .concat(ChargesValidationSchema),
};

export const OrderFormik = {
  assignRiderValue: (values?: Partial<IPickupAgent>) => ({
    name: values?.name,
    email: values?.email,
    remarks: values?.remarks,
    phone: values?.phone,
    vendor: values?.vendor?._id,
  }),
  packageValues: (values?: Partial<IOrderItems>) => ({
    commodity: values?.commodity?.map((e) => e?._id) || [],
    description: values?.description,
    serialNumber: values?.serialNumber,
    length: values?.length || 0,
    breadth: values?.breadth || 0,
    height: values?.height || 0,
    weight: values?.weight,
    quantityInBox: values?.quantityInBox,
    isHandleWithCare: values?.isHandleWithCare || false,
  }),
  charges: (values?: Partial<IPackageCharge>) => ({
    title: values?.title,
    description: values?.description,
    amount: values?.amount,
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
  consigneeValues: (values?: Partial<IConsignee>) => ({
    consignee: {
      name: values?.name,
      email: values?.email,
      country: values?.country,
      phone: values?.phone,
      secondaryPhone: values?.secondaryPhone,
      address: {
        street: values?.address?.street,
        city: values?.address?.city,
        county: values?.address?.county,
        postalCode: values?.address?.postalCode,
      },
    },
  }),
  shipperValues: (values?: Partial<IShipper>) => ({
    shipper: {
      phone: values?.phone,
      name: values?.name,
      address: values?.address,
      email: values?.email,
      landmark: values?.landmark,
    },
  }),
  pickupDetailsValues: (values?: Partial<IUserPackageOrderPayload>) => ({
    isSelfDrop: values?.isSelfDrop || false,
    pickupTimeSlot: values?.pickupTimeSlot,
    specialInstructionByCustomer: values?.specialInstructionByCustomer,
  }),
  invoiceValues: (values?: Partial<IPackageInvoice>) => ({
    invoice: {
      invoiceNumber: values?.invoiceNumber, // same as wayBillNumber
      invoiceDate: values?.invoiceDate || moment().format("YYYY-MM-DD"), // invoice date w.r.t invoice
      referenceNumber: values?.referenceNumber, // invoice number w.r.t invoice
      shipmentValue: values?.shipmentValue,
      invoiceType: values?.invoiceType,
      currency: values?.currency,
      INCOTerms: values?.INCOTerms,
      note: values?.note,
      items:
        values?.items?.map((e) => OrderFormik.invoicePackageValues(e)) || [],
      totalWeight: values?.totalWeight,
      invoiceAmount: values?.invoiceAmount,
    },
  }),
  initialValues: (values?: Partial<IUserPackageOrderPayload>) => {
    return {
      vendor: values?.vendor,
      deliveryType: values?.deliveryType,
      sourceCountry: values?.sourceCountry,
      destinationCountry: values?.destinationCountry,
      isSelfDrop: values?.isSelfDrop || false,
      isDox: values?.isDox || false,
      pickupTimeSlot: values?.pickupTimeSlot,
      specialInstructionByCustomer: values?.specialInstructionByCustomer,
      itemsCustomer: values?.itemsCustomer?.map((e) =>
        OrderFormik.packageValues(),
      ) || [
        OrderFormik.packageValues({
          weight: 1,
        }),
      ],
      ...OrderFormik.consigneeValues(values?.consignee),
      ...OrderFormik.shipperValues(values?.shipper),
    };
  },
  fitValues: (values?: Partial<IOrder>): any => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      bookedDate: values?.bookedDate || moment().format("YYYY-MM-DD"),
      isDox: values?.isDox || false,
      trackingID: values?.trackingID,
      forwardingNumber: values?.forwardingNumber,
      serviceProvider: values?.serviceProvider, // like DHL - DHL EXPRESS-EX LHR
      carrier: values?.carrier,

      deliveryType: values?.deliveryType?._id,
      sourceCountry: values?.sourceCountry,
      destinationCountry: values?.destinationCountry,
      isSelfDrop: true,
      itemsVendor: values?.itemsVendor?.map((e) =>
        OrderFormik.packageValues(e),
      ) || [OrderFormik.packageValues({ serialNumber: 1 })],
      charges: values?.charges?.map((e) => OrderFormik.charges(e)) || [],
      ...OrderFormik.consigneeValues(values?.consignee),
      ...OrderFormik.invoiceValues(values?.invoice),
      ...OrderFormik.shipperValues(values?.shipper),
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
  }),
  itemValidationSchema: yup.object().shape({
    commodity: yup?.array().of(yup.string()),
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
      name: yup?.string().required(" "),
      phone: yup?.string().required(" "),
      email: yup?.string().email(" "),
      address: yup.object().shape({
        street: yup.string().required(" "),
        city: yup.string().required(" "),
        postalCode: yup.string(),
      }),
    }),
    itemsCustomer: yup.array().of(
      yup.object().shape({
        description: yup?.string().required(" "),
        weight: yup?.number().min(0, " ").required(" "),
      }),
    ),
    shipper: yup.object().shape({
      name: yup?.string().required(" "),
      phone: yup?.string().required(" "),
      address: yup?.string().required(" "),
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
        postalCode: yup.string(),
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
  let totalWeight = 0,
    totalVolWeight = 0,
    chargeableWeight = 0;

  orderItems?.forEach((e) => {
    totalWeight += e?.weight;
    totalVolWeight += calcVolumetricWeight(e?.length, e?.breadth, e?.height);
    chargeableWeight += Math.max(
      e?.weight,
      calcVolumetricWeight(e?.length, e?.breadth, e?.height),
    );
  });

  return { totalVolWeight, totalWeight, chargeableWeight };
};

export const getEditableFields = (status: PackageStatusEnum) => {
  const statusOrder = VALID_STATUS_TRANSITIONS?.[status]?.order;

  return {
    isPickupDetailsEditable: statusOrder >= 0 && statusOrder <= 9,
    showVerifiedPackage: statusOrder >= 11,
    canEditPackages: statusOrder >= 9 && statusOrder <= 12,
    isConsigneeEditable: statusOrder <= 12 && statusOrder >= 0, // Consignee editable from order 0 to 12
    isShipperEditable: statusOrder <= 9 && statusOrder >= 0, // Shipper and assigned rider editable from order 0 to 9
    isAssignedRiderEditable: statusOrder <= 9,
    canAcceptCashPayment: statusOrder >= 11 && statusOrder <= 14, // Cash payment allowed from order 11 to 14
    showPickupAgentInfo: statusOrder >= 9,
    takeLocationAsInputInTimeline: statusOrder >= 12,
  };
};

export const CanPay = (order: IOrder) => {
  const statusOrder = VALID_STATUS_TRANSITIONS?.[order?.status]?.order;
  const isFreightFinal = order?.isFreightFinal;
  const hasPaid = order?.payment.hasPaid;
  return statusOrder >= 11 && statusOrder <= 14 && !hasPaid && isFreightFinal;
};
